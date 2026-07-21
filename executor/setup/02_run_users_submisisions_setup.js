const fs = require("fs");
const pool = require("../01_database_connection");

async function setup() {
  try {
    const sql = fs.readFileSync("./01_create_users_submissions_tables.sql", "utf8");
    await pool.query(sql);
    console.log("Tables created successfully!");
  } catch (err) {
    console.error("Error creating tables:", err.message);
  } finally {
    pool.end();
  }
}

setup();