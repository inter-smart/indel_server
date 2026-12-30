// Run with: npm run auth
// Adds a second admin account for the email below. Other accounts are never changed.
// Running it again resets this account's password to the value below.
require("dotenv").config();
const bcrypt = require("bcrypt");
const { models, sequelize } = require("../models");

const { User } = models;

const USERNAME = "stibu.jude";
const EMAIL = process.env.ADMIN_SEED_EMAIL || "stibu.jude@indelmoney.com";
const PASSWORD = process.env.ADMIN_SEED_PASSWORD || "2027@AdminIndel!";

async function seedAdmin() {
  try {
    const user = await User.findOne({ where: { email: EMAIL } });

    if (user && user.role !== "admin") {
      throw new Error(`${EMAIL} already belongs to the non-admin user "${user.username}"`);
    }

    const password = await bcrypt.hash(PASSWORD, 10);

    if (user) {
      await user.update({ password, isActive: true });
      console.log(`Admin "${user.username}" (${EMAIL}) already exists: password reset`);
    } else {
      await User.create({ username: USERNAME, email: EMAIL, password, role: "admin", isActive: true });
      console.log(`Created admin "${USERNAME}" with email ${EMAIL}`);
    }
  } catch (error) {
    console.error("Admin seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

seedAdmin();
