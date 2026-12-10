# Bittu Kumar — Blue Nexus V12 (Cinematic Executive Portfolio)

Plain HTML + CSS + vanilla JavaScript. No framework, no build step, no paid service, no external requests (fonts are bundled: Inter and Lora, SIL Open Font License).

## Run in VS Code
1. Unzip, then File → Open Folder → select `Bittu_Kumar_Cinematic_Portfolio_V12`.
2. Install the **Live Server** extension → right-click `index.html` → **Open with Live Server**. (Double-clicking `index.html` also works.)

## Change log: V11 → V12
- **Certifications & Professional Qualifications** (new dedicated section): PMP, JCHNE, RHCE, DCA, CCNA and **CYBER SECURITY** in a six-tile credential wall. All six tiles have the same size, the same display typography and the same layout (PMP's date and DCA's issuer appear only as small supporting text). Three different hover lights alternate across the tiles. Each tile opens the matching gallery card. "Sabiour Security" is replaced everywhere by "Cyber Security"; no certificate title, issuer or date was invented for it.
- **Expertise as a bento:** twelve capability areas in three groups: *Management* (Project Management, IT Project Management), *Infrastructure & Networks* (IT Infrastructure Management, Network Administration, Data Centre Administration, Firewall and Network Infrastructure) and *Operations* (Command Centre Operations, Election Technology Operations, CCTV & Kiosk Monitoring, Railway CCTV / MNVR, Technical Troubleshooting, Field Operations). Every point is taken from the resume / earlier portfolio. Project Management is the highlighted block.
- **Statistics:** 10+ years, 200–4,500 team members (election operations), 38 districts (Bihar CCTV & kiosk monitoring). The geographical coverage is a separate ribbon listing the eight locations; no state count and no district total is shown.
- **Projects:** four layouts (standard, mirrored, wide banner, film strip) instead of ten identical ones; capability labels on each project; filter by capability area. Four photo placeholders per project remain.
- **About** is now a bento with a layered portrait frame and new facts (Since 2013, Patna base, 28-member team led at Wipro InfoTech/IIFL) rather than repeating the hero.
- **Experience:** large outlined milestone numerals added to the five entries.
- **Contact** is a bento (email, phone, location, résumé download). Contact details are unchanged.
- **Typography:** numbered section labels, outlined section numerals, an outlined "IT PROJECT MANAGER" line behind the hero, word-by-word heading reveals.
- **Intro:** a horizontal lens flare is added as BK appears (the rest of the V11 sequence is kept: void → portal → BK → name → portrait → pass through the portal; skippable and replayable).
- **Mobile menu:** now a full-screen numbered sheet with staggered links (page scroll locked while open).
- **Navigation:** same labelled floating glass bar as V11 (Home, About, Expertise, Coverage, Projects, Experience, Education, Certifications, Contact, Resume).
- Unchanged from V11: the new portrait, theme system and persistence, resume download, coverage map, no audio, no cursor changes.

## Still needed from Sir
1. **Certificate images:** put files in `assets/certificates/` named `pmp.jpg`, `jchne.jpg`, `rhce.jpg`, `dca.jpg`, `ccna.jpg`, `cyber-security.jpg` (plus `jetking.jpg`, `sophos.jpg`; awards in `assets/awards/`). Until then each card shows a designed "not added yet" state (no broken images). To add another: add one line in `config.js` → `certificates`.
2. **Full certificate titles, issuers and dates** for JCHNE, RHCE, CCNA and Cyber Security (nothing was invented). Add `?edit` to the URL to see the note on each card.
3. **Project photographs** (`assets/projects/project-01 … project-10`, four per project: `project-01-01.jpg` … `-04.jpg`).
4. **Confirmations:** PMP (IIM Ranchi, February 2026) and the two awards come from the earlier portfolio, not from the resume. The résumé lists Jetking Hardware & Networking (2014), DCA (City Zone, Patna) and a Sophos Firewall XG training certificate; CCNA appears only as a skill.
5. **The downloadable résumé PDF still says "19 districts"** (two places). The website no longer does. Please update the PDF.
6. **Jharkhand:** an earlier instruction mentioned it, the final list of eight locations did not. It is not in the coverage map (the résumé's IIFL role, Bihar and Jharkhand, remains in Experience).
7. Uttarakhand, Punjab and Uttar Pradesh say "details to be added" because no project details were supplied.

## Content checklist (verified by the automated browser test)
- [x] Ten projects × four image slots  - [x] Five employment entries  - [x] Eight coverage locations (list + map)
- [x] No "19 districts" text anywhere on the page or in the source  - [x] 10+, 200–4,500, 38 shown; no state count
- [x] Project Management and all twelve capability areas (bento, ticker, project filter)
- [x] Education 61%, 64.25%, 60%  - [x] Six qualifications displayed at identical size, "Cyber Security" spelling, no "Sabiour" left
- [x] No invented issuer/date on any new certification  - [x] Navigation: ten labelled links, each reaches its section
- [x] Intro, skip, replay  - [x] Theme toggle and persistence  - [x] Resume download  - [x] Reduced-motion mode  - [x] No horizontal overflow (320–1920 px)
- [x] No JavaScript errors  - [x] No audio code, no cursor code, no mouse-tracking code (source search)
- [ ] Not tested: Safari, Firefox, real GPU frame rate, a real touch device

## Performance (measured with Chrome's DevTools Protocol in headless Chromium, software rendering)
- Idle on the hero for 4 s with all ambient animation running: 2 ms of main-thread work.
- Full-page scroll (552 frames): script ≈ 0.4 ms, style ≈ 0.5 ms, layout ≈ 0.1 ms per frame; total main-thread task ≈ 16 ms per frame in this software-rendered environment (V11 measured ≈ 31 ms in the same setup).
- These are not real-GPU frame rates and no 60 FPS claim is made. Please record a scroll in Chrome DevTools → Performance on your laptop. Add `?lite` to the URL for the lightweight mode.
- Techniques: transform/opacity animations, ambient motion only while its section is visible, drift paused while scrolling, no backdrop blur on always-visible fixed UI, IntersectionObserver reveals, lazy-loaded images, one rAF-throttled scroll handler.

## Files
`index.html` · `style.css` · `script.js` (rendering, gallery, viewer) · `motion.js` (intro, reveals, nav, scroll) · `config.js` (all content and paths) · `assets/` · `_backup/` (V11 source and your original V8 ZIP).
