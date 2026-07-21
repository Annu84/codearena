const fs = require("fs");

async function downloadDataset() {
  const url = "https://raw.githubusercontent.com/google-research/google-research/master/mbpp/mbpp.jsonl";

  console.log("Downloading MBPP dataset...");
  const response = await fetch(url);
  const text = await response.text();

  fs.writeFileSync("mbpp.jsonl", text);
  console.log("Downloaded and saved as mbpp.jsonl");
}

downloadDataset();