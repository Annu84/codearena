const { Worker } = require("bullmq");
const { runCode } = require("./02_docker_executor");
const { judgeSubmission } = require("./04_judge");
const { connection } = require("./03_queue_setup");
const pool = require("./01_database_collection");

const worker = new Worker(
  "code-execution",
  async (job) => {
    const { code, input, problemId, userId } = job.data;
    console.log(`Processing job ${job.id}...`);

    let result;

    if (problemId) {
      result = await judgeSubmission(problemId, code);

      await pool.query(
        `INSERT INTO submissions (code, input, output, error, status, problem_id, verdict, user_id)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [code, input || "", result.got || "", result.details || "", "completed", problemId, result.verdict, userId]
      );
    } else {
      result = await runCode(code, input);

      await pool.query(
        `INSERT INTO submissions (code, input, output, error, status, user_id)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [code, input, result.output, result.error, result.success ? "completed" : "failed", userId]
      );
    }

    return result;
  },
  {
    connection,
    concurrency: 3,
  }
);

worker.on("completed", (job, result) => {
  console.log(`Job ${job.id} completed:`, result);
});

worker.on("failed", (job, err) => {
  console.error(`Job ${job.id} failed:`, err.message);
});

console.log("Worker is listening for jobs...");