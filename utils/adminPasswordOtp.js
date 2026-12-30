const crypto = require("crypto");
const { models } = require("../models/index");
const CustomError = require("./customError");
const { sendPasswordResetEmail } = require("../services/emailService");

// Admin password changes are approved by this mailbox, never by the admin's own address.
const RECIPIENT = process.env.ADMIN_OTP_EMAIL;
const OTP_TTL_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;

const failedAttempts = new Map();

// Not an email address, so the public email-based OTP flows cannot reach it.
const keyFor = (user) => `admin-pwd:${user.id}`;

const clear = async (user) => {
  failedAttempts.delete(keyFor(user));
  await models.Otp.destroy({ where: { email: keyFor(user) } });
};

const send = async (user) => {
  await clear(user);

  const otp = crypto.randomInt(100000, 1000000).toString();
  await models.Otp.create({ email: keyFor(user), otp, expires_at: new Date(Date.now() + OTP_TTL_MS) });

  const sent = await sendPasswordResetEmail(
    RECIPIENT,
    otp,
    "Approver",
    `A password change was requested for the admin account "${String(user.username).replace(/[<>&]/g, "")}". Share this code only if you approve it.`,
  );

  if (!sent) {
    await clear(user);
    throw new CustomError("Could not send the OTP email. Please try again", 502);
  }
};

const verify = async (user, otp) => {
  const key = keyFor(user);
  const record = await models.Otp.findOne({ where: { email: key } });

  if (!record) {
    throw new CustomError("Invalid OTP. Please request a new one", 400);
  }

  if (new Date() > record.expires_at) {
    await clear(user);
    throw new CustomError("OTP has expired. Please request a new one", 400);
  }

  if (record.otp !== String(otp)) {
    const attempts = (failedAttempts.get(key) || 0) + 1;
    if (attempts >= MAX_ATTEMPTS) {
      await clear(user);
      throw new CustomError("Too many wrong attempts. Please request a new OTP", 400);
    }
    failedAttempts.set(key, attempts);
    throw new CustomError("Invalid OTP", 400);
  }
};

module.exports = { send, verify, consume: clear };
