const fs = require("fs");
const pool = require("../01_database_collection");

async function importMBPP(limit = 50) {
  const lines = fs.readFileSync("../mbpp.jsonl", "utf8").trim().split("\n");

  console.log(`Total problems in file: ${lines.length}`);
  console.log(`Importing first ${limit} problems...`);

  let imported = 0;

  for (const line of lines) {
    if (imported >= limit) break;

    let problem;
    try {
      problem = JSON.parse(line);
    } catch (err) {
      continue; // skip malformed lines, if any
    }

    // Insert the problem
    const result = await pool.query(
      `INSERT INTO problems (title, description, difficulty, check_type)
       VALUES ($1, $2, $3, $4) RETURNING id`,
      [
        `MBPP Problem ${problem.task_id}`,
        problem.text,
        "Medium",
        "assert",
      ]
    );

    const problemId = result.rows[0].id;

    // Insert each assert statement as a test case
    for (let i = 0; i < problem.test_list.length; i++) {
      await pool.query(
        `INSERT INTO test_cases (problem_id, input, expected_output, is_hidden)
         VALUES ($1, $2, $3, $4)`,
        [
          problemId,
          problem.test_list[i], // storing the assert statement itself in "input"
          "",                    // no separate expected_output needed for assert-style
          i === 0 ? false : true, // first test case visible, rest hidden
        ]
      );
    }

    imported++;
  }

  console.log(`Imported ${imported} problems successfully!`);
  pool.end();
}

importMBPP(974);