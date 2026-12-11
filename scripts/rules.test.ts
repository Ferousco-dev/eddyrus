import assert from "node:assert/strict";
import { test } from "node:test";
import { findProblems } from "./rules";

const rulesFor = (file: string, text: string, size = 0) => findProblems(file, text, size).map((f) => f.rule);

test("bad code in src is caught", () => {
  const cases: [string, string, string][] = [
    ["src/App.tsx", 'import { Menu } from "lucide-react";', "UI-7"],
    ["src/App.tsx", 'import { FaBeer } from "react-icons/fa";', "UI-7"],
    ["src/styles/base.css", 'font-family: "Inter", sans-serif;', "UI-6"],
    ["index.html", '<link href="https://fonts.googleapis.com/css2?family=Fraunces" />', "UI-6"],
    ["src/styles/card.css", "backdrop-filter: blur(12px);", "UI-8"],
    ["src/styles/hero.css", "background: linear-gradient(90deg, #7c3aed, #ec4899);", "UI-8"],
    ["src/App.tsx", "<span>\u{1F680} Projects</span>", "UI-9"],
    ["src/styles/base.css", "word-break: break-all;", "UI-5"],
    ["src/App.tsx", "<p>I build apps — fast ones</p>", "TEXT-1"],
    ["src/App.tsx", "<p>Seamless experiences</p>", "TEXT-1"],
    ["src/App.tsx", "const x: any = 1;", "CODE-7"],
    ["src/App.tsx", "// @ts-ignore", "CODE-7"],
    ["src/App.tsx", "// TODO: finish", "CODE-6"],
    ["src/App.tsx", 'console.log("hi");', "CODE-6"],
    ["src/config.ts", `const key = "${"sk-ant-"}${"a".repeat(30)}";`, "SEC-1"],
  ];
  for (const [file, text, rule] of cases) {
    assert.ok(rulesFor(file, text).includes(rule), `${rule} should catch: ${text}`);
  }
});

test("forbidden files and heavy images are caught", () => {
  assert.ok(rulesFor(".env", "").includes("GIT-9"));
  assert.ok(rulesFor("dist/index.html", "").includes("GIT-9"));
  assert.ok(rulesFor("src/assets/hero.png", "", 900 * 1024).includes("SPEED-4"));
  assert.deepEqual(rulesFor("src/assets/hero.png", "", 120 * 1024), []);
  assert.deepEqual(rulesFor("src/assets/logos/nacos-logo-full.png", "", 800 * 1024), []);
});

test("clean code passes", () => {
  const clean = [
    ["src/App.tsx", 'import { HugeiconsIcon } from "@hugeicons/react";'],
    ["src/styles/base.css", "font-family: var(--font);"],
    ["src/App.tsx", "<p>I build small, fast apps.</p>"],
    ["scripts/rules.ts", "Inter and Fraunces are named here only to ban them"],
  ];
  for (const [file, text] of clean) assert.deepEqual(rulesFor(file!, text!), [], text);
});
