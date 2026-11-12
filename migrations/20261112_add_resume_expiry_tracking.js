"use strict";

/**
 * Add resume expiry lifecycle tracking to applicants, and a matching
 * "Resume Expired" application status so expired applications are
 * visible/filterable in the admin UI instead of just losing their file.
 *
 * Run: node migrations/20261112_add_resume_expiry_tracking.js
 * Roll back: node migrations/20261112_add_resume_expiry_tracking.js down
 */

const sequelize = require("../config/database");
require("dotenv").config();

async function up() {
  await sequelize.query(`
    ALTER TABLE applicants
      ADD COLUMN IF NOT EXISTS warning_sent_at TIMESTAMP WITH TIME ZONE NULL,
      ADD COLUMN IF NOT EXISTS expired_at TIMESTAMP WITH TIME ZONE NULL,
      ADD COLUMN IF NOT EXISTS archived_file VARCHAR(255) NULL;
  `);
  await sequelize.query(`
    INSERT INTO application_statuses (status_name, description, is_active, "order", created_at, updated_at)
    SELECT 'Resume Expired', 'Resume auto-expired after 6 months and is no longer considered', true,
           (SELECT COALESCE(MAX("order"), 0) + 1 FROM application_statuses), NOW(), NOW()
    WHERE NOT EXISTS (SELECT 1 FROM application_statuses WHERE status_name = 'Resume Expired');
  `);
  console.log("Added applicants.warning_sent_at/expired_at/archived_file and 'Resume Expired' status.");
}

async function down() {
  await sequelize.query(`DELETE FROM application_statuses WHERE status_name = 'Resume Expired';`);
  await sequelize.query(`
    ALTER TABLE applicants
      DROP COLUMN IF EXISTS warning_sent_at,
      DROP COLUMN IF EXISTS expired_at,
      DROP COLUMN IF EXISTS archived_file;
  `);
  console.log("Dropped applicants.warning_sent_at/expired_at/archived_file and 'Resume Expired' status.");
}

const command = process.argv[2]; // "up" | "down"

(async () => {
  try {
    await sequelize.authenticate();
    if (command === "down") {
      await down();
    } else {
      await up();
    }
    process.exit(0);
  } catch (err) {
    console.error("Migration failed:", err);
    process.exit(1);
  }
})();
