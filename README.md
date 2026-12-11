# Owa Edison Olaniyi (Eddyrus)

The personal site of Owa Edison Olaniyi, known as Eddyrus: Software Engineering student at OAU, founder of Eddyrus Media and TestFlow, and candidate for NACOS PRO.

Live at **https://edison.testflow.com.ng**

## What's on it

- **Home:** a handwritten welcome, a photo tile and a short bio. On a computer, hovering the photo pops it out with stickers for Eddyrus Media, TestFlow, Class Rep and NACOS.
- **About:** tapping the photo opens a full page that slides up from the bottom. It has real screens from TestFlow and the Eddyrus Media channel, what he's building, the roles he holds, and a "Join the movement" link to the WhatsApp group.
- **Links:** the "..." pill at the bottom opens WhatsApp, X and TikTok.
- **Music:** soft lo-fi starts on the first tap. The speaker button at the top left turns it off, and the site remembers.

## Run it

```bash
npm install
npm run dev
```

The site runs on http://localhost:5173. `npm install` also turns on the git hooks. Before you push, they run `npm run check`, `npm test` and `npm run build`.

Read `RULE.md` before changing anything.

## Built with

Vite, React and TypeScript, with no server. Satoshi font from Fontshare, Gochi Hand for the handwriting, Hugeicons for icons. Images are small WebP files; full-size originals are in `design/originals/`.

## Deploy

The site is hosted on Vercel. `vercel.json` sets the build and the security headers, including the Content Security Policy. The link preview image is `public/og.png`, made from `design/og/og.html`.

## Credit

The design is inspired by [pixelwrld.co](https://pixelwrld.co), Roman Tesliuk's personal site: the calm grey page, the handwritten welcome, the photo tile that pops out on hover, and the bottom pill that grows into the links panel. The code, photo, stickers and words here are our own.

The iPhone frame comes from the Lumo project.

Background music: "Chill lofi inspired" by omfgdude on [OpenGameArt](https://opengameart.org/content/chill-lofi-inspired), released as CC0. It is compressed to `src/assets/audio/chill-lofi.m4a` (48 kbps HE-AAC, with the volume lowered in the file).
