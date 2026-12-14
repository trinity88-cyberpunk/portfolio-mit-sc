# Handoff: Shataaxi Chauhan portfolio (continue on the Mac, with a browser)

Updated 2026-12-14. Read this first, then `index.html`.

## Where the code is
- Private repo: `trinity88-cyberpunk/portfolio-mit-sc`
  - `main` = the v4 site exactly as ChatGPT delivered it (Study-hosting.zip).
  - `claude/tender-edison-gjbibh` = the current work, open as draft PR #1. **Start from this branch.**
- Static site: plain HTML/CSS/JS, no build step. Open `index.html` in a browser to preview.
  - `index.html` = boot-up intro (retro computer) + mind map + selected work grid
  - `index.css`, `paper.css` = styles; `study.js` = all interactions
  - One page per project: `nus.html`, `storyteller.html`, `iit.html`, `uef.html`, `independent.html`, `netflix.html`, `wdc.html`, `cactus.html`, `about.html`, `archive.html`
  - `surveillance.html` is no longer linked from anywhere (replaced by `netflix.html`); delete it if she agrees.

## Who / purpose
Shataaxi ("Trinity") Chauhan, psychology researcher and media maker in Delhi. The portfolio is for her **MIT Media Arts and Sciences** application. Tone: creative yet minimal, delightful touches (fish, fruit, clouds), Matrix, Wes Anderson, Amélie. She dislikes anything that looks AI-generated ("less AI, more Pixar"). She talks fast via voice dictation; confirm which images or links she means before using them.

## Rules she has set
- **Nothing is published without her say-so.** She wants link-only viewing, not public.
- Keep interview material anonymous; unverified items stay clearly labelled placeholders.
- No music anywhere on the site.
- Use her real material (most of it is in Google Drive).

## Done on PR #1
- Mind-map nodes are patterned **folders with emoji** (🪧 protest, 🎓 dissertation, 📱 media & reels, 💼 Gen Z at work, ✏️ courses, 🌱 UEF, 🗃️ archive, 💬 Reddit). They open on hover. The red threads were kept; ask her whether to remove them.
- **Courses**: the binder dialog (`#binder`) is now a filterable sticker board of 15 courses.
- **Video essay**: card 06 and `netflix.html` for *How Netflix Killed Our Imagination*. The custom banner is `art/netflix-banner.svg`. Copy is based on her Drive doc "video essay script- netflix killing your imagination". "Watch the cut" links to the Drive file "How Netflix killed your imagination" (id `1JmD9LvC1mc60UN4zvh7txU5Wie_gSTOZ`, 4 GB .mov, link-shared). Replace it with a YouTube link once the essay is published.
- **WDC card/page**: illustrated exhibition wall (`.gallery` in CSS), labelled as a placeholder for a real Aiana photo.
- **CACTUS card/page**: `art/cactus-crowd.jpg`, a protest crowd redrawn as green terminal text so that no one is identifiable.
- Music placeholder removed; scroll reveal and hover motion added (respects reduced motion).

## Still to do (her list, in rough priority)
1. **LinkedIn and links**: she wants Claude to read her LinkedIn (https://www.linkedin.com/in/shataaxi-c-8bb37026a/) and several other links she will paste. Use the logged-in browser on the Mac.
2. **Camera / moodboard photos**: browse Google Photos (account shataaxi.chauhan88@gmail.com) and copy portfolio-suitable photos into a **new Drive folder for her to review**. Do not put them on the site until she approves. Her photography folder in Drive: https://drive.google.com/drive/u/4/folders/175kJSLzEOsZpBiIH4d0_pROB-D3zlNQT
3. **Face swap**: replace the face of the girl at the laptop (centre of the mind map, `art/folders.jpg` clipped by an SVG path in `index.html`) with hers. She will send a photo; a side profile with her hair is fine.
4. **WDC**: real photo of a student exhibition at Delhi University (Aiana, LSR) to replace the illustration. Her verified WDC role, from Drive emails: **Social Media Head, Nov 2023 to Jul 2024, led a team of 8**. Ask before adding that to the page.
5. **Animations**: she will share guides and tools. Reference: https://aibuilderspace.substack.com/p/23-tools-to-build-websites-that-arent (GSAP, Emil Kowalski motion, Three.js, genjutsu).
6. **Love, Learn and Play**: add the LLP games from the UEF website.
7. **Childhood media and highlight reel**: she will supply videos and pictures; she asked whether a highlight reel can be edited from scratch. The Archive page is hers to curate.
8. **Video essay**: YouTube link when it is published.
9. **Private sharing**: pick a link-only option before anything goes live. A private GitHub repo can't be viewed by link. GitHub Pages from a private repo needs a paid plan and makes the site public. Options: Netlify, Vercel or Cloudflare Pages with password or access control, or a public site with sensitive details removed. **Ask her before publishing.**
10. Before going public: clear the dissertation footage, and check permission for the Pinterest reference images (`art/office.jpg`, `threads.jpg`, `folders.jpg`, `terminal.jpg`).
