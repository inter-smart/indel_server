"use strict";

/**
 * Add address_title_3, address_third and document columns to footer_content.
 *
 * Run: node migrations/20261202_add_footer_content_address_and_document.js
 * Roll back: node migrations/20261202_add_footer_content_address_and_document.js down
 */

const sequelize = require("../config/database");
require("dotenv").config();

async function up() {
  await sequelize.query(`
    ALTER TABLE footer_content
      ADD COLUMN IF NOT EXISTS address_title_3 VARCHAR(255) NULL,
      ADD COLUMN IF NOT EXISTS address_third VARCHAR(255) NULL,
      ADD COLUMN IF NOT EXISTS document VARCHAR(255) NULL;
  `);
  console.log("Added footer_content.address_title_3/address_third/document.");
}

async function down() {
  await sequelize.query(`
    ALTER TABLE footer_content
      DROP COLUMN IF EXISTS address_title_3,
      DROP COLUMN IF EXISTS address_third,
      DROP COLUMN IF EXISTS document;
  `);
  console.log("Dropped footer_content.address_title_3/address_third/document.");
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
