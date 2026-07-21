const fs = require("fs");
const pool = require("../01_database_collection");

async function setup() {
  try {
    const sql = fs.readFileSync("./03_create_problems_tables.sql", "utf8");
    await pool.query(sql);
    console.log("Problems tables created successfully!");
  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    pool.end();
  }
}

setup();