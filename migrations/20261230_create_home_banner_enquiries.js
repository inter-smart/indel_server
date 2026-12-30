"use strict";

/**
 * Create the home_banner_enquiries table.
 *
 * Run: node migrations/20261230_create_home_banner_enquiries.js
 * Roll back: node migrations/20261230_create_home_banner_enquiries.js down
 */

const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
require("dotenv").config();

const queryInterface = sequelize.getQueryInterface();

const TABLE = "home_banner_enquiries";

async function up() {
  const tables = await queryInterface.showAllTables();
  if (tables.includes(TABLE)) {
    console.log(`Table "${TABLE}" already exists — skipping creation.`);
    return;
  }

  await queryInterface.createTable(TABLE, {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
    name: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING, allowNull: false },
    state_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: "states", key: "id" },
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    },
    pincode: { type: DataTypes.STRING(6), allowNull: true },
    createdAt: { type: DataTypes.DATE, allowNull: false },
    updatedAt: { type: DataTypes.DATE, allowNull: false },
  });

  console.log(`Table "${TABLE}" created.`);
}

async function down() {
  await queryInterface.dropTable(TABLE);
  console.log(`Table "${TABLE}" dropped.`);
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
