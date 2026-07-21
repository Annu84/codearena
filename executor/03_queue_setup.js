require("dotenv").config();
const { Queue } = require("bullmq");

const connection = {
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
};

const codeQueue = new Queue("code-execution", { connection });

module.exports = { codeQueue, connection };