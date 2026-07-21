const express = require("express");
const cors = require("cors");
const { codeQueue } = require("./03_queue_setup");
const pool = require("./01_database_collection");
const { signup, login, verifyToken } = require("./07_auth");
const { rateLimiter } = require("./08_rate_limiter");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/run", verifyToken, rateLimiter, async (req, res) => {
  const { code, input, problemId } = req.body;
  const userId = req.user.userId; // comes from the verified token

  if (!code) {
    return res.status(400).json({ error: "No code provided" });
  }

  const job = await codeQueue.add("execute", { code, input: input || "", problemId, userId });

  res.json({ jobId: job.id, message: "Submission queued" });
});
app.get("/status/:jobId", async (req, res) => {
  const job = await codeQueue.getJob(req.params.jobId);

  if (!job) {
    return res.status(404).json({ error: "Job not found" });
  }

  const state = await job.getState(); // "waiting", "active", "completed", "failed"
  const result = job.returnvalue; // only available once completed

  res.json({ state, result });
});

app.get("/problems", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, title, difficulty, check_type FROM problems ORDER BY id ASC`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch problems" });
  }
});

app.get("/problems/:id", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM problems WHERE id = $1`,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Problem not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch problem" });
  }
});
app.post("/signup", async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: "Username, email, and password are required" });
  }

  try {
    const user = await signup(username, email, password);
    res.json({ message: "Signup successful", user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await login(email, password);
    res.json(result);
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
});
app.get("/my-submissions", verifyToken, async (req, res) => {
  const userId = req.user.userId;

  try {
    const result = await pool.query(
      `SELECT s.id, s.problem_id, p.title, s.code, s.verdict, s.status, s.created_at
       FROM submissions s
       LEFT JOIN problems p ON s.problem_id = p.id
       WHERE s.user_id = $1
       ORDER BY s.created_at DESC`,
      [userId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch submissions" });
  }
});
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});