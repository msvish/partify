const fs = require("fs");

const csv = fs.readFileSync("sample_dataset.csv", "utf-8");
const rows = csv.trim().split("\n").slice(1);

const index = {};

for (const row of rows) {
  const values = row.split(",");
  const year = values[0].trim();
  const make = values[1].trim();
  const model = values[2].trim();
  const productType = values[3].trim();
  const url = values.slice(4).join(",").trim();

  if (!index[year]) index[year] = {};
  if (!index[year][make]) index[year][make] = {};
  if (!index[year][make][model]) index[year][make][model] = {};

  index[year][make][model][productType] = url;
}

fs.writeFileSync("data-index.json", JSON.stringify(index, null, 2));
console.log("Built data-index.json");
