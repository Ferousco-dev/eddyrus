import assert from "node:assert/strict";
import { test } from "node:test";
import { checkBranchName, checkCommitAuthor, checkCommitMessage, checkSubject } from "./policy";

test("good branch names pass", () => {
  for (const name of ["fix/waitlist-origin-check", "feat/streak-engine", "docs/team-rules", "security/rotate-session-secret", "fix/issue-42-login-loop"]) {
    assert.deepEqual(checkBranchName(name), [], name);
  }
});

test("bad branch names are refused with a reason", () => {
  const cases: [string, RegExp][] = [
    ["main", /protected/],
    ["claude/fix-login", /type\/what-it-fixes/],
    ["arena-o3-login", /type\/what-it-fixes/],
    ["fix/claude-login-bug", /not the tool used \("claude"\)/],
    ["feat/ai-agent-changes", /not the tool used/],
    ["Fix/Login", /type\/what-it-fixes/],
    ["fix/update", /doesn't say what changes/],
    ["fix/wip-2", /doesn't say what changes/],
    ["feature/login", /type\/what-it-fixes/],
    [`fix/${"a-".repeat(30)}end`, /keep it to 50/],
  ];
  for (const [name, expected] of cases) {
    assert.match(checkBranchName(name).join("\n"), expected, name);
  }
});

test("good commit messages pass", () => {
  for (const message of [
    "fix: stop streak resetting at UTC midnight",
    "feat(lessons): add lesson validator",
    "docs: explain the deploy steps\n\nNeon and Resend setup were missing.",
    "Merge branch 'main' into fix/waitlist-origin-check",
    "fix: keep refresh alive across tabs\n\nCo-Authored-By: Ada Lovelace <ada@example.com>",
  ]) {
    assert.deepEqual(checkCommitMessage(message), [], message);
  }
});

test("bad commit messages are refused with a reason", () => {
  const cases: [string, RegExp][] = [
    ["", /empty/],
    ["fixed stuff", /should look like "type: what changed"/],
    ["fix: update", /too vague/],
    ["fix: wip", /too vague/],
    ["feat: add the brand new lesson generator that reads course material and writes lessons", /keep it to 72/],
    ["fix: stop streak reset.", /full stop/],
    ["fix: stop streak reset\nmore details", /blank line/],
    ["fix: stop streak reset at midnight\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>", /Remove AI author/],
    ["feat: add lesson page\n\n🤖 Generated with Claude Code", /Remove AI author/],
  ];
  for (const [message, expected] of cases) {
    assert.match(checkCommitMessage(message).join("\n"), expected, JSON.stringify(message));
  }
});

test("git's comment lines are ignored", () => {
  assert.deepEqual(checkCommitMessage("fix: keep code out of the address bar\n# Please enter the commit message\n"), []);
  assert.deepEqual(checkSubject("Revert \"feat: add streaks\""), []);
});

test("agent and bot co-authors are refused, people are allowed", () => {
  for (const trailer of [
    "Co-authored-by: arena-agent <297053741+arena-agent@users.noreply.github.com>",
    "Co-authored-by: Claude <noreply@anthropic.com>",
    "Co-authored-by: devin-ai-integration[bot] <158243242+devin-ai-integration[bot]@users.noreply.github.com>",
    "co-authored-by: Cursor Agent <cursoragent@cursor.com>",
    "Assisted-by: GPT-5",
  ]) {
    assert.match(checkCommitMessage(`feat(admin): add course endpoints\n\n${trailer}`).join("\n"), /Remove AI author/, trailer);
  }
  assert.deepEqual(checkCommitMessage("fix: keep refresh alive across tabs\n\nCo-authored-by: Emerald Oluwadare <emerald@example.com>"), []);
});

test("commits authored by an AI tool are refused", () => {
  assert.match(checkCommitAuthor("arena-agent", "297053741+arena-agent@users.noreply.github.com").join(), /is an AI tool/);
  assert.deepEqual(checkCommitAuthor("CalebPiusC", "296163557+CalebPiusC@users.noreply.github.com"), []);
});

