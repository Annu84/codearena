require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
const pool = require("../01_database_collection");

async function checkCount() {
  try {
    const result = await pool.query("SELECT COUNT(*) FROM problems");
    console.log("Problems in Render database:", result.rows[0].count);
  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    pool.end();
  }
}

checkCount();