const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require("./01_database_collection");

require("dotenv").config();
const JWT_SECRET = process.env.JWT_SECRET;

async function signup(username, email, password) {
  // Hash the password before storing it — never store plain text passwords
  const passwordHash = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username, email`,
    [username, email, passwordHash]
  );

  return result.rows[0];
}

async function login(email, password) {
  const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [email]);

  if (result.rows.length === 0) {
    throw new Error("Invalid email or password");
  }

  const user = result.rows[0];

  // Compare the plain password against the stored hash
  const isValid = await bcrypt.compare(password, user.password_hash);

  if (!isValid) {
    throw new Error("Invalid email or password");
  }

  // Create a JWT token — this proves "this user is logged in" for future requests
  const token = jwt.sign(
    { userId: user.id, username: user.username },
    JWT_SECRET,
    { expiresIn: "7d" }
  );

  return { token, user: { id: user.id, username: user.username, email: user.email } };
}

// Middleware — checks if a request has a valid token before allowing access
function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "No token provided" });
  }

  const token = authHeader.split(" ")[1]; // format is "Bearer <token>"

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // attach user info to the request for later use
    next(); // allow the request to continue
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

module.exports = { signup, login, verifyToken };