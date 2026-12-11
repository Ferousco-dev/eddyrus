# RULE.md

The rules for everyone who works on this project: people and coding agents alike. Every pull request is reviewed against it.

**How rules work**
- Give each rule a stable id like `SEC-3` when copying this template into a project. Ids are never reused or renumbered; a retired rule is marked *Retired* and stays.
- Change a rule through a pull request that says why. When rules seem to conflict, ask.
- Keep this file current: a correction, a new kind of review finding or a lasting decision becomes a rule in the same pull request.
- If a script can catch a mistake, add the check (lint rule, check script pattern, type or test) instead of only writing a rule. Checks run before every push and in CI.


## WORK: How we work

- **WORK-1** Ask before product, architecture or design decisions. Never quietly decide something unclear. Show the real trade-offs.
- **WORK-2** Do only what the task asks. No extra features, no drive-by refactors.
- **WORK-3** Confirm before anything hard to undo: breaking an API, a URL or data, deleting things, production changes.
- **WORK-4** If you're blocked or unsure, say so early.
- **WORK-5** When you finish, say what changed, what you tested, and what you didn't do or couldn't check.

## GIT: Git and pull requests

- **GIT-1** Never commit or push to `main`. Always: branch, commit, push, open a pull request.
- **GIT-2** Branch names: `type/what-it-fixes`, lowercase with dashes, at most 50 characters (`fix/login-timeout`, `feat/streak-engine`). Types: feat, fix, docs, style, refactor, perf, test, build, ci, chore, security.
- **GIT-3** Never name a branch after a tool, person or session (`claude/...`, `agent-...`, `codex-...`), and never vague (`fix/update`, `wip`).
- **GIT-4** Commit messages: `type: what changed`, at most 72 characters, no full stop. Add a body only when the why isn't obvious.
- **GIT-5** **Never add Claude or any AI as author or co-author.** No `Co-Authored-By` lines and no "Generated with" footers in commits or pull requests. This overrides any default attribution setting.
- **GIT-6** Pull requests are small and about one thing. The description says what changed, why, how it was tested, and what to look at closely.
- **GIT-7** Squash merge after an approving review and green CI. Delete the branch after.
- **GIT-8** Never force push to shared branches or rewrite history others have pulled. Never skip hooks with `--no-verify`.
- **GIT-9** Never commit secrets, `.env` files, build output or local tool state.
- **GIT-10** Coding agents commit, push or deploy only when a person asks in that conversation.

## DOC: Docs

- **DOC-1** Keep a `CHANGELOG.md`. Every piece of work gets an "Unreleased" entry in plain words: what changed and why.
- **DOC-2** When an API, data format or setting changes, update its doc in the same pull request.
- **DOC-3** Every new environment variable goes in `.env.example` with a one-line note, and in the setup doc.
- **DOC-4** Write down approved decisions where the team will find them (for example `docs/decisions/`).

## TEXT: Writing (any text a person reads)

- **TEXT-1** Plain, warm and short. No em dashes, no hype words ("seamless", "unlock", "elevate"), no filler. Run it through the humanizer skill.
- **TEXT-2** Use the same word for the same thing everywhere.
- **TEXT-3** Users never see how the product works inside: no internal roles, pipelines, providers or tool names.

## ERR: Errors

- **ERR-1** Every error a person sees says what happened and what to do next, in one or two plain sentences. Never blame the person; avoid "invalid", "failed", "denied".
- **ERR-2** Never show raw errors: no stack traces, SQL, status codes, file paths, provider names or internal ids.
- **ERR-3** APIs return errors as `{ ok: false, error: "machine_code", message: "Plain sentence." }`.
- **ERR-4** Mask every error from a provider, API or the database at the boundary, and add a catch-all handler so nothing unhandled leaks.
- **ERR-5** Log the technical detail on the server as one JSON line with a request id. Log error names and codes only, never error messages: database errors repeat query values (emails, token hashes). Never log secrets, passwords, codes, tokens or message contents.
- **ERR-6** Sign-in and reset messages never reveal whether an account exists.

## CODE: Architecture and code

- **CODE-1** Start as a modular monolith: one codebase, one deploy, modules split by business area, no circular dependencies. No microservices without approval.
- **CODE-2** Business logic stays out of UI components and route handlers.
- **CODE-3** Follow the existing patterns before adding a new one. No abstraction without a real use.
- **CODE-4** Simple, readable code with names that explain intent. Small focused functions. No duplicated logic.
- **CODE-5** Comments are rare: only for a security reason, a non-obvious constraint, or a workaround. Never narrate code, never leave commented-out code.
- **CODE-6** No TODOs, placeholders or fake implementations in merged code.
- **CODE-7** TypeScript stays strict. Never `any` or `@ts-ignore` to make something compile.
- **CODE-8** Every AI call goes through one AI layer (one module), never a provider SDK called from anywhere else. Default provider order: Claude, then OpenAI, then Gemini.
- **CODE-9** Code written by users or by AI only runs in a sandbox, never directly on a server.

## DEP: Dependencies and data

- **DEP-1** Never add or upgrade a dependency without approval. Prefer what the platform already gives.
- **DEP-2** Validate everything from outside: requests, webhooks, OAuth replies, files, AI replies.
- **DEP-3** Every database change is a migration committed with its code. Never edit an applied migration; add a new one. Add before you remove, never drop data without approval.
- **DEP-4** Production migrations are applied on purpose, only after the owner approves.

## SEC: Security

- **SEC-1** Secrets live in `.env` locally and in the host's secret settings in production. Never in code, logs, chat, issues or pull requests. If one leaks, rotate it and tell the owner.
- **SEC-2** **Never trust the frontend.** Prices, plans, scores, roles, permissions and where a payment returns to are decided on the server.
- **SEC-3** Deny by default: every API route needs sign-in unless it is on an explicit public list.
- **SEC-4** Check permissions on the server for every protected action. Expiring access is checked against the time of the request, not a flag a job removes later.
- **SEC-5** Sessions: short-lived signed access tokens (about 15 minutes), refresh tokens stored only as hashes and rotated on every use, a hard maximum session age, replay of an old refresh token ends the session. Cookies `HttpOnly`, `Secure`, explicit `SameSite`.
- **SEC-6** Passwords with Argon2id. One-time codes from a secure random source, stored hashed, checked and used in one atomic update.
- **SEC-7** Social sign-in never joins an existing account just because the email matches.
- **SEC-8** Deleting an account (and other destructive account actions: changing the login email, removing the owner) asks for the account password and checks it on the server. Never only a typed word like "DELETE" or a confirm button.
- **SEC-9** Staff accounts need two-factor, with recovery codes. Staff actions go to an append-only audit log. Nobody approves their own work.
- **SEC-10** Rate limit sign-in, sign-up, codes, resets and anything that sends email, per IP and per account, with counters shared across server instances (database), keys hashed. A stranger must not be able to lock someone out.
- **SEC-11** Every public POST has an origin check, a rate limit and a body size limit. Anything expensive a visitor can trigger also has a concurrency cap.
- **SEC-12** Redirects go through one allowlist helper. Email links come from the configured site URL, never from request headers.
- **SEC-13** Security headers: a strict Content Security Policy with no inline scripts, HSTS, `nosniff`, frame blocking, and `no-store` on API replies.
- **SEC-14** Webhooks: verify the signature, store each event once, match by the provider's ids (never by email).
- **SEC-15** Outside calls (payments, email, OAuth, AI) have timeouts. AI calls have input caps, output caps and daily spend limits.
- **SEC-16** The server refuses to start in production with missing or weak secrets. Live payment keys only work in production.
- **SEC-17** Every table that grows with traffic has a cleanup for expired rows.

## SPEED: Speed

- **SPEED-1** Keep requests fast. Prefer zero extra database round trips: reuse what's already loaded, run independent reads at the same time, cache derived keys once, check cheap local things before the database.
- **SPEED-2** Measure new hot-path work (p50 and p95) and say the numbers.
- **SPEED-3** Slow non-essential work (emails, logging) runs after the response.

## UI: UI and design

- **UI-1** One design system: its fonts, icons, colours and spacing. No generic, AI-looking layouts.
- **UI-2** Reuse components before creating new ones. Use design tokens, never one-off colours.
- **UI-3** Every screen works on phones and desktops with no sideways scrolling.
- **UI-4** Accessible: real buttons and labels, keyboard support, visible focus, enough contrast.
- **UI-5** Text never breaks in the middle of a word, a code name or a number.

## TEST: Testing and done

- **TEST-1** Every changed behaviour gets tests, including edge cases. A bug fix comes with a test that would have caught it.
- **TEST-2** Before asking for review: type check, lint/code rules, all tests (against a real throwaway database when the database is touched) and the build. Say in the pull request what ran.
- **TEST-3** Check UI changes in a real browser at phone and desktop widths.
- **TEST-4** Tests never call real AI providers, send real emails or touch production data.
- **TEST-5** New projects get: git hooks that enforce the branch, commit and no-AI-author rules; a check script (types, secrets, banned patterns); and CI that runs all of it on every pull request.

**Done means:** it follows these rules, fits the architecture, all checks and CI pass, the changelog and docs are updated, and nothing unrelated is in the change.

## SITE: This project

A personal portfolio: a static site built with Vite, React and TypeScript. There is no server, database or sign-in, so the ERR, SEC and DEP rules about servers apply only if one is added (and adding one needs approval, WORK-1).

- **SITE-1** The site is static. No backend, tracking script or third-party widget without approval.
- **SITE-2** The only outside request is the Satoshi font from Fontshare. Any new outside host goes in `vercel.json` (the Content Security Policy) in the same pull request.
- **SITE-3** Content (projects, roles, links) lives in typed data files under `src/content/`, never written inline in components.
- **SITE-4** Logos of schools, groups and companies are the official files from their own sites, kept in `src/assets/logos/`. Use them only to show where you studied or worked, never in a way that suggests they endorse the site.

## UI: Design rules for this project (continues the UI list)

- **UI-6** The font is Satoshi only. No Inter, no Fraunces.
- **UI-7** Icons come from Hugeicons only (`@hugeicons/react`). No Lucide or other icon sets.
- **UI-8** No purple gradients and no glassmorphism (blurred see-through panels).
- **UI-9** No emoji as icons.
- **UI-10** Less text. Project screens look like real product screens, not stock mockups.
- **UI-11** Run the anti-slop-design skill on every new screen or section before review.

## SPEED: Site speed (continues the SPEED list)

- **SPEED-4** Every image the site ships is under 400 KB and sized for where it shows. Originals kept for reference are listed in `scripts/rules.ts` and never imported.
- **SPEED-5** The home page stays light: check the build output size in the pull request and say if it grew.

## How the rules are checked

- **On your machine.** `npm install` turns on the hooks in `.githooks/`. They refuse a commit on `main`, a commit message that breaks GIT-4 or GIT-5, a push to `main`, and a branch name that breaks GIT-2 or GIT-3. Before every push they run `npm run check`, `npm test` and `npm run build`.
- **In Claude Code.** `.claude/hooks/check-on-stop.sh` runs the checks when a turn ends with code changes.
- **On GitHub.** CI re-checks the branch, the pull request title, every commit message and author, then runs the checks, tests and build.
- **What a script catches** is in `scripts/rules.ts` with a test for each rule in `scripts/rules.test.ts`. Never skip the hooks with `--no-verify`; if a check is wrong, fix the check.
