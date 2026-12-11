import { execSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import { findProblems, type Finding } from "./rules";

const files = execSync("git ls-files -co --exclude-standard", { encoding: "utf8" })
  .split("\n")
  .filter(Boolean)
  .filter((file) => !file.startsWith("node_modules/"));

const findings: Finding[] = [];

for (const file of files) {
  let text = "";
  let size = 0;
  try {
    size = statSync(file).size;
    if (!/\.(png|jpe?g|webp|avif|gif|ico|woff2?|otf|ttf)$/i.test(file)) text = readFileSync(file, "utf8");
  } catch {
    continue;
  }
  if (text.includes("\u0000")) text = "";
  findings.push(...findProblems(file, text, size));
}

if (findings.length) {
  for (const f of findings) {
    console.error(`${f.file}${f.line ? `:${f.line}` : ""}  [${f.rule}] ${f.message}`);
  }
  console.error(`\n${findings.length} problem${findings.length === 1 ? "" : "s"} found. See RULE.md for each rule.`);
  process.exit(1);
}
console.log(`Code rules: ${files.length} files checked, no problems.`);
