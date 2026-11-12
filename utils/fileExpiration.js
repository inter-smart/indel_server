// scripts/fileExpiration.js
const { models } = require("../models/index");
const cron = require("node-cron");
const { Op } = require("sequelize");
const fs = require("fs/promises");
const path = require("path");
const { resumeExpiryWarningMail, resumeExpiredMail, resumeExpiryHRDigestMail } = require("../services/emailService");

const EXPIRY_DAYS = 183; // ~6 months
const WARNING_LEAD_DAYS = 15;
const WARNING_DAYS = EXPIRY_DAYS - WARNING_LEAD_DAYS;
const ARCHIVE_DIR = path.join("uploads", "archived-resumes");
const ARCHIVE_RETENTION_DAYS = 30; // grace period before the archived resume is hard-deleted
const RESUME_EXPIRED_STATUS = "Resume Expired";

const daysAgo = (days) => new Date(Date.now() - days * 24 * 60 * 60 * 1000);

// Warn applicants ~15 days before their resume hits the 6-month mark. Guarded
// by warning_sent_at so a given applicant only gets this email once.
async function sendExpiryWarnings() {
  const candidates = await models.Applicants.findAll({
    where: {
      file: { [Op.ne]: null },
      file_uploaded_at: { [Op.lt]: daysAgo(WARNING_DAYS) },
      warning_sent_at: null,
      is_active: true,
    },
  });

  for (const applicant of candidates) {
    await resumeExpiryWarningMail(applicant.email, applicant.name, WARNING_LEAD_DAYS);
    await applicant.update({ warning_sent_at: new Date() });
  }

  return candidates.length;
}

// Actually expire resumes older than 6 months: archive the file (don't delete
// it yet), mark linked applications as "Resume Expired" so admins can see it,
// and notify both the applicant and HR instead of failing silently.
async function expireResumes() {
  const expired = await models.Applicants.findAll({
    where: {
      file: { [Op.ne]: null },
      file_uploaded_at: { [Op.lt]: daysAgo(EXPIRY_DAYS) },
      is_active: true,
    },
  });

  if (!expired.length) return 0;

  const expiredStatus = await models.ApplicationStatus.findOne({ where: { status_name: RESUME_EXPIRED_STATUS } });
  await fs.mkdir(ARCHIVE_DIR, { recursive: true });

  const digestRows = [];
  for (const applicant of expired) {
    const archivedPath = path.join(ARCHIVE_DIR, path.basename(applicant.file));
    try {
      await fs.rename(applicant.file, archivedPath);
    } catch (err) {
      if (err.code !== "ENOENT") console.error(`Failed to archive resume for applicant ${applicant.id}:`, err);
    }

    if (expiredStatus) {
      await models.JobApplications.update({ status_id: expiredStatus.id }, { where: { applicant_id: applicant.id } });
      await models.GeneralApplications.update({ status_id: expiredStatus.id }, { where: { applicant_id: applicant.id } });
    }

    await resumeExpiredMail(applicant.email, applicant.name);
    digestRows.push({ name: applicant.name, email: applicant.email, fileUploadedAt: applicant.file_uploaded_at });

    await applicant.update({
      file: null,
      file_uploaded_at: null,
      warning_sent_at: null,
      expired_at: new Date(),
      archived_file: archivedPath,
    });
  }

  const hrUsers = await models.User.findAll({ where: { role: "hr", isActive: true } });
  const hrEmails = hrUsers.map((u) => u.email).filter(Boolean);
  if (hrEmails.length) await resumeExpiryHRDigestMail(hrEmails, digestRows);

  return expired.length;
}

// Hard-delete archived resumes once they've sat in the archive past the
// retention window, instead of leaving them (or losing them) untracked.
async function purgeArchivedResumes() {
  const toPurge = await models.Applicants.findAll({
    where: {
      archived_file: { [Op.ne]: null },
      expired_at: { [Op.lt]: daysAgo(ARCHIVE_RETENTION_DAYS) },
    },
  });

  for (const applicant of toPurge) {
    await fs.unlink(applicant.archived_file).catch((err) => {
      if (err.code !== "ENOENT") console.error(`Failed to purge archived resume for applicant ${applicant.id}:`, err);
    });
    await applicant.update({ archived_file: null });
  }

  return toPurge.length;
}

// Weekly at midnight IST, same schedule as before.
cron.schedule(
  "0 0 * * 0",
  async () => {
    try {
      await sendExpiryWarnings();
      await expireResumes();
      await purgeArchivedResumes();
    } catch (error) {
      console.error("Error processing resume expiration lifecycle:", error);
    }
  },
  {
    timezone: "Asia/Kolkata",
  },
);

module.exports = { sendExpiryWarnings, expireResumes, purgeArchivedResumes };
