const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

function runCode(userCode, userInput) {
  return new Promise((resolve, reject) => {
    // Generate a unique ID so multiple submissions don't overwrite each other's files
    const id = crypto.randomBytes(8).toString("hex");
    const codeFilePath = path.join(__dirname, `temp_${id}.py`);
    const inputFilePath = path.join(__dirname, `input_${id}.txt`);

    fs.writeFileSync(codeFilePath, userCode);
    fs.writeFileSync(inputFilePath, userInput);

    const dockerCommand = `docker run --rm -i --network none --memory="128m" --cpus="0.5" -v "${codeFilePath}:/app/temp_code.py:ro" python:3.11-slim timeout 5 python3 /app/temp_code.py`;

    const child = exec(dockerCommand, (error, stdout, stderr) => {
      // Cleanup: delete temp files no matter what happens
      fs.unlinkSync(codeFilePath);
      fs.unlinkSync(inputFilePath);

      if (error) {
        // Non-zero exit code (could be timeout, crash, or code error)
        resolve({ success: false, output: stdout, error: stderr || error.message });
        return;
      }
      resolve({ success: true, output: stdout, error: stderr });
    });

    fs.createReadStream(inputFilePath).pipe(child.stdin);
  });
}

// Test it
module.exports = { runCode };