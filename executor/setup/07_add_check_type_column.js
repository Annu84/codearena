require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const pool = require("../01_database_collection");

async function addColumn() {
  try {
    await pool.query(`ALTER TABLE problems ADD COLUMN check_type VARCHAR(20) DEFAULT 'io';`);
    console.log("check_type column added successfully!");
  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    pool.end();
  }
}

addColumn();