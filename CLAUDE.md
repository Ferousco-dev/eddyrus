# Portfolio

A personal portfolio site. Static Vite + React + TypeScript, no server.

**Read `RULE.md` before any change.** Every pull request is reviewed against it.

## Commands

- `npm run dev`: the site on http://localhost:5173
- `npm run check`: types plus the code rules in `scripts/rules.ts`
- `npm test`: all tests (rule checks and git policy)
- `npm run build`: the production build in `dist/`

## Map

- `src/App.tsx`, `src/main.tsx`: the page and its entry.
- `src/content/`: typed data for projects, roles and links (SITE-3).
- `src/styles/tokens.css`: colours, spacing and the font. Use these, never one-off values.
- `src/assets/logos/`: official logos (NACOS, OAU, TestFlow). The site uses the small `.webp` copies; full-size originals live in `design/originals/` and `nacos-logo-full.png`. New images: convert and crop with `cwebp` (`-crop x y w h`), not `sips`: sips makes PNGs bigger and can ignore `--cropOffset`.
- `vercel.json`: security headers and the Content Security Policy (Vercel). Live at https://edison.testflow.com.ng.
- `scripts/check.ts`, `scripts/rules.ts`: the code rules. `scripts/git/`: branch and commit rules for the hooks and CI.
- `docs/decisions/`: approved decisions.

## Traps

- New outside host (font, image, embed)? Add it to the Content Security Policy in `vercel.json`, or it is blocked in production.
- The NACOS logo is green on transparent; `nacos-logo-white.png` is only for dark backgrounds.

## Before you finish

Run `npm run check`, `npm test` and `npm run build`. Add a `CHANGELOG.md` entry. Check UI in a browser at phone and desktop widths. If a script could catch the mistake you fixed, add it to `scripts/rules.ts` with a test.
