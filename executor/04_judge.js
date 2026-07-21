const { runCode } = require("./02_docker_executor");
const pool = require("./01_database_collection");

async function judgeSubmission(problemId, userCode) {
  // Step 1: Get the problem's check_type
  const { rows: problemRows } = await pool.query(
    `SELECT check_type FROM problems WHERE id = $1`,
    [problemId]
  );

  if (problemRows.length === 0) {
    return { verdict: "Error", message: "Problem not found" };
  }

  const checkType = problemRows[0].check_type;

  // Step 2: Fetch test cases
  const { rows: testCases } = await pool.query(
    `SELECT input, expected_output FROM test_cases WHERE problem_id = $1`,
    [problemId]
  );

  if (testCases.length === 0) {
    return { verdict: "Error", message: "No test cases found for this problem" };
  }

  if (checkType === "assert") {
    return await judgeAssertBased(userCode, testCases);
  } else {
    return await judgeIOBased(userCode, testCases);
  }
}

// Original stdin/stdout style judging (your existing problems)
async function judgeIOBased(userCode, testCases) {
  for (let i = 0; i < testCases.length; i++) {
    const testCase = testCases[i];
    const result = await runCode(userCode, testCase.input);

    if (!result.success) {
      return { verdict: "Runtime Error", failedOn: i + 1, details: result.error };
    }

    const actualOutput = result.output.trim();
    const expectedOutput = testCase.expected_output.trim();

    if (actualOutput !== expectedOutput) {
      return {
        verdict: "Wrong Answer",
        failedOn: i + 1,
        expected: expectedOutput,
        got: actualOutput,
      };
    }
  }

  return { verdict: "Accepted", totalTestCases: testCases.length };
}

// New: function + assert style judging (MBPP problems)
async function judgeAssertBased(userCode, testCases) {
  for (let i = 0; i < testCases.length; i++) {
    const assertStatement = testCases[i].input; // we stored the assert statement here

    // Combine the user's function code with this one assert statement
    const combinedCode = `${userCode}\n${assertStatement}`;

    const result = await runCode(combinedCode, ""); // no stdin needed for this style

    if (!result.success) {
      // Check if it failed specifically due to AssertionError (wrong logic)
      // vs some other crash (syntax error, etc.)
      if (result.error.includes("AssertionError")) {
        return { verdict: "Wrong Answer", failedOn: i + 1, details: "Assertion failed" };
      }
      return { verdict: "Runtime Error", failedOn: i + 1, details: result.error };
    }
    // If no error, this test case passed — continue to the next one
  }

  return { verdict: "Accepted", totalTestCases: testCases.length };
}

module.exports = { judgeSubmission };