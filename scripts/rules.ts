export type Finding = { file: string; line?: number; rule: string; message: string };

const FORBIDDEN_FILES: [RegExp, string][] = [
  [/(^|\/)\.env$|(^|\/)\.env\.local$|\.env\.[a-z]+\.local$/, "local env files hold secrets and are never committed"],
  [/^dist\/|^\.vercel\/|^\.netlify\/|^\.wrangler\//, "build output and tool state are never committed"],
  [/\.tsbuildinfo$/, "build caches are never committed"],
];

const SECRET_PATTERNS: [RegExp, string][] = [
  [/sk-ant-[A-Za-z0-9_-]{20,}/, "an Anthropic API key"],
  [/\bsk-(proj-)?[A-Za-z0-9_-]{32,}/, "an OpenAI API key"],
  [/\bAIza[0-9A-Za-z_-]{35}\b/, "a Google API key"],
  [/\bre_[A-Za-z0-9]{8}_[A-Za-z0-9]{16,}/, "a Resend API key"],
  [/\bgh[pousr]_[A-Za-z0-9]{30,}/, "a GitHub token"],
  [/\bAKIA[0-9A-Z]{16}\b/, "an AWS access key"],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "a private key"],
];

const SOURCE = /^src\/.*\.(ts|tsx)$/;
const STYLE_OR_MARKUP = /^(src\/.*\.(css|tsx)|index\.html)$/;
const TEST = /\.test\.tsx?$/;
const IMAGE = /^(src|public)\/.*\.(png|jpe?g|webp|avif|gif)$/i;

// Images the site ships stay small. Originals kept for reference are listed here and never imported.
const LARGE_IMAGE_ALLOWED = new Set(["src/assets/logos/nacos-logo-full.png"]);
const MAX_IMAGE_BYTES = 400 * 1024;

type LineRule = { applies: (file: string) => boolean; pattern: RegExp; rule: string; message: string };

const LINE_RULES: LineRule[] = [
  { applies: (f) => SOURCE.test(f), pattern: /\b(TODO|FIXME|XXX)\b/, rule: "CODE-6", message: "no TODOs in merged code" },
  { applies: (f) => SOURCE.test(f), pattern: /\bdebugger\b/, rule: "CODE-6", message: "remove the debugger statement" },
  { applies: (f) => SOURCE.test(f), pattern: /@ts-(ignore|nocheck|expect-error)/, rule: "CODE-7", message: "don't silence the type checker" },
  { applies: (f) => SOURCE.test(f), pattern: /:\s*any\b|as any\b|<any>/, rule: "CODE-7", message: "no `any`; give it a real type" },
  { applies: (f) => SOURCE.test(f) && !TEST.test(f), pattern: /console\.log\(/, rule: "CODE-6", message: "remove debug logging" },
  { applies: (f) => SOURCE.test(f), pattern: /from ["'](lucide|lucide-react|@phosphor-icons|react-icons|@heroicons|@tabler\/icons)/, rule: "UI-7", message: "icons come from Hugeicons only" },
  { applies: (f) => STYLE_OR_MARKUP.test(f), pattern: /\b(Inter|Fraunces)\b/, rule: "UI-6", message: "the font is Satoshi; no Inter or Fraunces" },
  { applies: (f) => STYLE_OR_MARKUP.test(f), pattern: /backdrop-filter:\s*blur|backdropFilter:\s*["'`]blur/, rule: "UI-8", message: "no glassmorphism" },
  { applies: (f) => STYLE_OR_MARKUP.test(f), pattern: /(linear|radial|conic)-gradient\([^)]*(#(7c3aed|8b5cf6|a855f7|9333ea|6d28d9|c084fc)|purple|violet|rebeccapurple)/i, rule: "UI-8", message: "no purple gradients" },
  { applies: (f) => STYLE_OR_MARKUP.test(f), pattern: /word-break:\s*break-all|overflow-wrap:\s*anywhere|wordBreak:\s*["']break-all/, rule: "UI-5", message: "never break text in the middle of a word; change the layout" },
  { applies: (f) => (SOURCE.test(f) && !TEST.test(f)) || f === "index.html", pattern: /—/, rule: "TEXT-1", message: "no em dashes in text people read" },
  { applies: (f) => (SOURCE.test(f) && !TEST.test(f)) || f === "index.html", pattern: /\b(seamless(ly)?|unlock|elevate|supercharge|revolutioni[sz]e|cutting-edge|game-?changer|synergy|leverage)\b/i, rule: "TEXT-1", message: "no hype words" },
];

// Emoji used as icons. Covers the main pictograph blocks; plain symbols like arrows are fine.
const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F000}-\u{1F2FF}]/u;

export function findProblems(file: string, text: string, size: number): Finding[] {
  const findings: Finding[] = [];

  for (const [pattern, why] of FORBIDDEN_FILES) {
    if (pattern.test(file)) findings.push({ file, rule: "GIT-9", message: why });
  }

  if (IMAGE.test(file) && size > MAX_IMAGE_BYTES && !LARGE_IMAGE_ALLOWED.has(file)) {
    findings.push({ file, rule: "SPEED-4", message: `image is ${Math.round(size / 1024)} KB; resize or compress it under ${MAX_IMAGE_BYTES / 1024} KB` });
  }

  if (!text) return findings;

  text.split("\n").forEach((content, index) => {
    const line = index + 1;
    for (const [pattern, what] of SECRET_PATTERNS) {
      if (pattern.test(content)) findings.push({ file, line, rule: "SEC-1", message: `looks like ${what}; remove it and rotate it` });
    }
    for (const check of LINE_RULES) {
      if (check.applies(file) && check.pattern.test(content)) findings.push({ file, line, rule: check.rule, message: check.message });
    }
    if (/^src\/.*\.tsx$/.test(file) && EMOJI.test(content)) {
      findings.push({ file, line, rule: "UI-9", message: "no emoji as icons; use a Hugeicons icon" });
    }
  });

  return findings;
}
