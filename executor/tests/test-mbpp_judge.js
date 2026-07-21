const { judgeSubmission } = require("./judge");

async function main() {
  const wrongCode = `def min_cost(cost, m, n):
    return 0  # always returns 0, definitely wrong`;

  const result = await judgeSubmission(2, wrongCode);
  console.log("Result:", result);

  process.exit(0);
}

main();