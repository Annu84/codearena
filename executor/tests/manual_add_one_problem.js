const pool = require("./db");

async function addProblem() {
  try {
    // Insert the problem itself
    const problemResult = await pool.query(
      `INSERT INTO problems (title, description, difficulty)
       VALUES ($1, $2, $3) RETURNING id`,
      [
        "Add Two Numbers",
        "Given two integers separated by a space, print their sum.",
        "Easy",
      ]
    );

    const problemId = problemResult.rows[0].id;
    console.log("Problem created with ID:", problemId);

    // Insert test cases for this problem
    const testCases = [
      { input: "2 3", expected_output: "5", is_hidden: false }, // visible example
      { input: "10 20", expected_output: "30", is_hidden: true },
      { input: "-5 5", expected_output: "0", is_hidden: true },
      { input: "999999 1", expected_output: "1000000", is_hidden: true },
    ];

    for (const tc of testCases) {
      await pool.query(
        `INSERT INTO test_cases (problem_id, input, expected_output, is_hidden)
         VALUES ($1, $2, $3, $4)`,
        [problemId, tc.input, tc.expected_output, tc.is_hidden]
      );
    }

    console.log("Test cases added successfully!");
  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    pool.end();
  }
}

addProblem();