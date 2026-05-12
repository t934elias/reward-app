/**
 * Import Sequelize.
 */
const Sequelize = require("sequelize");

/**
 * Load environment variables from .env file.
 */
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "mysql",
    define: {
      timestamps: true,
      createdAt: false,
      updatedAt: true,
    }
  }
);

module.exports = sequelize;
