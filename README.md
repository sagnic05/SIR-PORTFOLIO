# Bittu Kumar — Premium Cinematic Executive Portfolio (V10 — BLUE NEXUS)

Plain HTML + CSS + vanilla JavaScript. No framework, no build step, no paid service, no external requests (fonts are bundled).

## Run in VS Code
1. Unzip, then VS Code → File → Open Folder → select `Bittu_Kumar_Cinematic_Portfolio_V9`.
2. Install the **Live Server** extension → right-click `index.html` → **Open with Live Server**.
(Double-clicking `index.html` also works.)

## V10 — BLUE NEXUS
- **Intro (about 8 s, skippable, replayable, silent):** void with a distant light → a blue portal emerges and rotates → BK monogram → BITTU KUMAR, title and tagline → your portrait assembled from glass plates, brackets and a scan of light → the camera passes through the portal into the site.
- **Navigation:** no top bar. Corner orbs (BK, Resume, theme) plus a floating vertical glass rail with a travelling light marker and hover labels. On phones it becomes a menu sheet.
- **Hero:** letter-by-letter name, portrait in an arched glass frame with layered glass plates and two orbit rings, light streaks, floating wireframe geometry, particles, a perspective floor, and animated light travelling around three glass panels. All motion is transform/opacity and runs only while the hero is on screen.
- **Every section has its own environment and motion:** split-word headings, a horizontal keyword ticker, concentric portal arcs (About), a career index that follows the entry in view (Experience), a perspective floor (Expertise), perspective-entrance galleries with spotlights, frames and scroll parallax (Projects), scan lines and rotating card entrances (Certificates), score bars (Education), and a large slow portal behind Contact.
- No custom cursor or mouse tracking anywhere (the hero depth is driven by scroll and time only). No audio.

## Performance: what was measured (Chrome DevTools Protocol, headless Chromium)
- Idle on the hero for 4 s with all ambient animation running: ~11 ms of main-thread work (the ambient motion is compositor-only).
- Full-page scroll, 426 frames: script ≈ 0.5 ms/frame, style ≈ 0.9 ms/frame, layout ≈ 0.1 ms/frame.
- Diagnosed causes of earlier cost: always-visible fixed elements with backdrop-filter (removed from the fixed UI) and large fixed background layers (reduced to two smaller ones). In software rendering the background layers still cost raster time; with GPU-style rasterization they made no measurable difference.
- NOT measured: real GPU frame rate on your laptop. Headless software rendering cannot show that. Please check DevTools → Performance → record a scroll. `?lite` in the URL switches to the lightweight mode (no hero effects, no animated borders).

## What changed in V9
- **New main photograph**: your supplied "Id Cards Photo.jpeg", unaltered (no filters, no AI, no stretching). Exported as WebP + JPEG at 480 / 800 / 1199 px (`assets/profile/`); the untouched original is kept as `bittu-kumar-original.jpg`. Used in the hero, the About section and nowhere else (the old 378×496 photo is gone).
- **Education** = exact resume text: B.Sc Chemistry (Hons), LNMU, Mar 2011 – Mar 2014, 61% · Intermediate in Science, BSEB, Mar 2009 – Mar 2011, 64.25% · Matriculation, BSEB, 2009, 60%. Edit in `config.js` → `education`.
- **Certificates & Awards gallery**: filter (All / Certificates / Awards), elegant enlarged viewer (arrow keys, swipe, Esc, PDF support), and a reserved slot for future items.
- **Zero sound**: all audio code, files and buttons removed. **Cursor**: no cursor styling or cursor scripts anywhere.
- Full visual redesign, new intro, dark + light themes, redesigned every section. Content, ten projects (4 photo slots each), five jobs, resume download, theme persistence, intro replay all preserved.

## Adding certificates later (no redesign needed)
1. Put the image (.jpg/.png/.webp) or PDF in `assets/certificates/` (awards: `assets/awards/`).
2. Open `config.js`, find `certificates:`, and add ONE line (a commented template is there):
   `{ kind:"certificate", title:"Name", issuer:"Issuer", date:"Year", file:"assets/certificates/your-file.jpg" }`
   Use `kind:"award"` for awards. Cards whose file does not exist show "Image not added yet" instead of a fake image.
3. The existing six entries expect: `pmp.jpg`, `jetking.jpg`, `dca.jpg`, `sophos.jpg` (certificates) and `project-excellence.jpg`, `dm-murshidabad.jpg` (awards) — just drop the files in with those names.
Tip: open the site with `?edit` at the end of the URL (e.g. `index.html?edit`) to see the exact file path expected on every empty slot.

## Project photos
`assets/projects/project-XX/project-XX-01.jpg … -04.jpg` (XX = 01–10). If you use WebP/PNG change `imageExt` in `config.js`. Photos load lazily.
(While photos are missing, the browser console lists "404" for those files; this is expected and harmless.)

## Files
`index.html` structure · `style.css` design · `script.js` rendering, theme, gallery, viewer · `motion.js` intro, reveals, scroll, nav · `config.js` all content and paths · `assets/fonts` (Inter, Lora — SIL Open Font License).

## Performance notes
Animations use transform/opacity; reveals use IntersectionObserver; one rAF-throttled passive scroll handler; ambient background drift pauses when the tab is hidden, while scrolling, in the viewer, in reduced-motion, and on low-powered devices (add `?lite` to the URL to force the lightweight mode). Backdrop blur is limited to ~14 px on a handful of surfaces. Please confirm smoothness on your own laptop with DevTools → Performance; it was only measured here in a software-rendered headless browser.
