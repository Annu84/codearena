const { judgeSubmission } = require("../04_judge_logic");

async function main() {
  // Broken code (syntax error - bad indentation)
  const brokenCode = `a, b = input().split()\n  print(int(a) + int(b))`;

  const result = await judgeSubmission(1, brokenCode);
  console.log("Result:", result);

  process.exit(0);
}

main();