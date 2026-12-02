"use strict";

/**
 * Add grievance_phone and grievance_email columns to footer_content.
 *
 * Run: node migrations/20261202_add_footer_content_grievance.js
 * Roll back: node migrations/20261202_add_footer_content_grievance.js down
 */

const sequelize = require("../config/database");
require("dotenv").config();

async function up() {
  await sequelize.query(`
    ALTER TABLE footer_content
      ADD COLUMN IF NOT EXISTS grievance_phone VARCHAR(255) NULL,
      ADD COLUMN IF NOT EXISTS grievance_email VARCHAR(255) NULL;
  `);
  console.log("Added footer_content.grievance_phone/grievance_email.");
}

async function down() {
  await sequelize.query(`
    ALTER TABLE footer_content
      DROP COLUMN IF EXISTS grievance_phone,
      DROP COLUMN IF EXISTS grievance_email;
  `);
  console.log("Dropped footer_content.grievance_phone/grievance_email.");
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
