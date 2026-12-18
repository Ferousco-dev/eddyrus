# Changelog

## Unreleased

- Removed encoded code a stolen login force-pushed into the build and script files.
- Set up the project: Vite, React and strict TypeScript, Satoshi font, Hugeicons, base design tokens.
- Added the rules (`RULE.md`), git hooks, CI and a check script that blocks banned fonts, icon sets, emoji icons, purple gradients, em dashes, secrets and heavy images.
- Added the official NACOS, OAU and TestFlow logos.
- Rebuilt the home page after pixelwrld.co: handwritten welcome, one photo tile that pops out with stickers on desktop hover (Class Rep, Eddyrus Media, TestFlow, NACOS), and a short bio.
- Added the bottom "..." pill that grows into WhatsApp, X and TikTok links.
- Added the "Read about me" page: a full-screen sheet that springs up from below, with the NACOS badge, a Join the movement button, a project showcase, three short sections, a Let's connect card and a handwritten sign-off.
- Credited pixelwrld.co in the README.
- Phones now get the desktop layout scaled down to fit, instead of a separate layout. The About page scrollbar is hidden, and Class Rep uses the OAU logo.
- The About list now uses the TestFlow, NACOS and OAU logos, and shows the NACOS PRO run instead of Student Union publicity.
- Drew the Eddyrus Media mark as SVG (from the official logo, without the seasonal hat) and used it on the hover bubble, the About list and the channel mockup. Let's connect now has a drawn megaphone.
- On phones, body text now shows at about 15px, a little darker, so it stays readable while the layout is scaled down.
- Eddyrus Media now uses its official logo image instead of the redrawn mark.
- Phones now use pixelwrld's measured phone typography (28px headings, 14px body, full-width buttons, 40px margins) instead of a scaled-down desktop. The Let's connect megaphone is redrawn in blue.
- The Eddyrus Media slide now shows a real screenshot of the channel inside an iPhone frame (the frame from Lumo).
- The iPhone mockup now has a real iOS status bar and home bar, so the notch no longer covers the channel name. Removed the green glow behind that slide.
- The TestFlow slide now shows three real app screens in light iPhone frames, with the tab bar sitting above the home bar like on a real phone.
- All site images are now small WebP files (the photo went from 213 KB to 23 KB). Full-size originals are kept in `design/originals/`.
- Fixed the TestFlow screenshots: the phone's own status bar no longer shows under the iOS one.
- Fixed spacing on short screens: the bottom "..." pill no longer sits on the bio, and the photo's hover stickers stay on screen on short laptops.
- The open link panel is solid, so the bio no longer shows through it. "Message me on WhatsApp" stays on one line on small phones.
- Added a link preview image (`public/og.png`, made from `design/og/og.html`) and its share tags.
- Added soft lo-fi background music ("Chill lofi inspired" by omfgdude, CC0). It starts on the first tap, has an on/off button at the top left, remembers when it is turned off, and pauses when the tab is hidden. The file is 853 KB and only downloads after that first tap.
- Moved the security headers to `vercel.json` for Vercel hosting (and allowed the site's own audio). The share image now uses the full address on edison.testflow.com.ng. Rewrote the README.
- The music now tries to start by itself when the page opens. Where the browser blocks that, the first tap, click or key press anywhere starts it.
- Removed the blue tap flash on phones and the outline after mouse clicks. Keyboard focus rings stay.
- Added a small handwritten "click me" arrow by the photo ("tap me" on phones). It hides on hover. Shrank the song from 853 KB to 678 KB by switching to HE-AAC, which keeps music sounding full at low sizes.
- Fixed music not starting on phones: the first tap now uses an event phones accept for sound, and any later tap starts it again if it stopped. It no longer pauses when the visitor switches tabs.
