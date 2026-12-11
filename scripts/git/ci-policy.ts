import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { checkBranchName, checkCommitAuthor, checkCommitMessage, checkSubject } from "./policy";

type PullRequestEvent = {
  pull_request?: { title?: string; head?: { ref?: string; sha?: string }; base?: { sha?: string } };
};

const eventPath = process.env.GITHUB_EVENT_PATH;
if (!eventPath) {
  console.error("GITHUB_EVENT_PATH is not set; this script runs inside GitHub Actions.");
  process.exit(1);
}
const event = JSON.parse(readFileSync(eventPath, "utf8")) as PullRequestEvent;
const BRANCH = event.pull_request?.head?.ref ?? "";
const PR_TITLE = event.pull_request?.title ?? "";
const BASE_SHA = event.pull_request?.base?.sha ?? "";
const HEAD_SHA = event.pull_request?.head?.sha ?? "";
const SHA_RE = /^[0-9a-f]{40}$/;
if (!SHA_RE.test(BASE_SHA) || !SHA_RE.test(HEAD_SHA)) {
  console.error("The pull request event has no valid commit range.");
  process.exit(1);
}
const problems: string[] = [];

problems.push(...checkBranchName(BRANCH).map((p) => `Branch: ${p}`));
problems.push(...checkSubject(PR_TITLE).map((p) => `Pull request title (it becomes the commit on main): ${p}`));

const log = execFileSync("git", ["log", "--no-merges", "--format=%H%x1f%an%x1f%ae%x1f%B%x1e", `${BASE_SHA}..${HEAD_SHA}`], { encoding: "utf8" });
for (const entry of log.split("\x1e").map((e) => e.trim()).filter(Boolean)) {
  const [sha, name, email, message] = entry.split("\x1f");
  const short = (sha ?? "").slice(0, 7);
  for (const p of checkCommitAuthor(name ?? "", email ?? "")) problems.push(`Commit ${short}: ${p}`);
  for (const p of checkCommitMessage(message ?? "")) problems.push(`Commit ${short}: ${p}`);
}

if (problems.length) {
  console.error(problems.map((p) => `• ${p}`).join("\n"));
  process.exit(1);
}
console.log("✓ Branch, title and commits follow RULE.md.");
