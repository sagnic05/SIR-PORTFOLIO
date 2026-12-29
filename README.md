# Bittu Kumar — Cinematic Executive Portfolio

A premium, cinematic, blue-themed professional portfolio for **Bittu Kumar, IT Project Manager and Network Administrator**. Plain HTML, CSS and vanilla JavaScript: no framework, no Node.js or npm, no backend, no database, no paid service. Fonts are bundled (Inter and Lora, SIL Open Font License).

## Technology stack
HTML5 · CSS3 (custom properties, `backdrop-filter`, `@property`) · vanilla JavaScript (IntersectionObserver, Fetch, AbortController) · FormSubmit (feedback email, free third-party service).

## Folder structure
| Path | Purpose |
|---|---|
| `index.html` | All sections, the intro, the navigation, the feedback form |
| `style.css` | Styling, dark and light themes, responsive rules |
| `script.js` | Renders content from `config.js`; galleries, lightbox, filters, coverage map |
| `motion.js` | Intro and replay, scroll reveals, navigation, in-page scrolling and history |
| `feedback.js` | Feedback form logic (validation, submission, timeout, status messages) |
| `feedback-config.js` | Receiving email, endpoint, limits, the four status messages |
| `config.js` | All portfolio content and image mapping |
| `assets/profile/` | Profile photograph (WebP and JPEG at three sizes, plus the untouched original) |
| `assets/resume/` | Résumé PDF (unchanged) |
| `assets/projects/<project folder>/` | Project photographs (`01-basu`, `02-rpcau`, … `10-drcc-bihar`) |
| `assets/certificates/`, `assets/awards/` | Certificate and award images |
| `assets/fonts/` | Bundled fonts |
| `.nojekyll` | Tells GitHub Pages to serve the folder as-is |

## Run locally (VS Code Live Server)
1. Unzip and open the folder in VS Code (File → Open Folder).
2. Install the **Live Server** extension.
3. Right-click `index.html` → **Open with Live Server**.
Use Live Server rather than double-clicking the file: the feedback form sends over http(s).

## Deploy to GitHub Pages
1. Create a repository and upload the **contents** of this folder to the repository root (so `index.html` is at the top level).
2. Repository **Settings → Pages → Build and deployment**: Source "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Open the URL GitHub shows (for example `https://<user>.github.io/<repository>/`).
All asset paths are relative, so the site also works from a sub-folder. Direct section links such as `…/#projects` work. FormSubmit accepts requests from any origin, but its own limits and rules apply.

## Feedback system (FormSubmit)
- Fields: **Name** (required), **Email** (optional, checked only when given), **Rating** (optional, 1–5 stars, can be cleared), **Message** (required, 10–2,000 characters, live counter). There is no category field. A hidden honeypot field (`_honey`) blocks bots; FormSubmit's CAPTCHA protection is left on.
- Request: JSON `POST` to `https://formsubmit.co/ajax/<receivingEmail>` with the subject "New feedback — Bittu Kumar Portfolio". The visitor's email is sent only when valid (FormSubmit uses it as Reply-To); the rating only when chosen.
- Behaviour: the JSON `success` value decides success (not the HTTP status alone). A 18-second timeout stops requests from hanging; there is **no automatic retry**, so duplicate emails cannot be created. The submit button is disabled while sending and always restored. The form resets only after the service accepts the message; after any failure the visitor's text is kept.
- Messages: success "Thank you! Your feedback has been submitted successfully." · failure "Unable to send your feedback. Your message has been preserved. Please try again." · timeout "The request timed out. Please check your connection before trying again."

### Status of the current recipient
The current **testing recipient** is **sagnicbhattacharyya310@gmail.com**. It has been **activated with FormSubmit and three real submissions were confirmed received by the project owner** (all four fields; name, message and a 1-star rating without email; name and message only). That verification was done on the earlier build; the form logic was updated in this release (new messages, timeout, clearable rating), and **this release has not been re-tested with a real submission**.

### Change the recipient later
Open `feedback-config.js` and change the single line `const receivingEmail = "…";`. The endpoint, the form and the interface need no other change. **A new address must be activated by FormSubmit separately**: send one real test message, open the activation email FormSubmit sends to the new address (check spam), activate it, then send a second test message and confirm it arrives. Until that is done, do not assume delivery to the new address works. (With FormSubmit's AJAX endpoint the address is part of the request URL and is therefore visible in the page source; FormSubmit documents an option to use an alias instead.)

## Add project photographs
1. Copy the image into the project's folder, for example `assets/projects/01-basu/basu-network-room.jpg`.
2. Open `config.js`, find `projectMedia`, and add one line:
   `1: [ { file:"basu-network-room.jpg", caption:"Optional factual caption" } ],`
   (the number is the project number 1–10; up to four images per project; the first is the large one; the caption appears in the viewer.)
Images that are not listed make no request, so nothing breaks while a project has fewer than four photographs.

## Add certificate images
Copy the image (or a PDF) into `assets/certificates/` (or `assets/awards/`), then in `config.js` → `certificates` set `image:"assets/certificates/<name>.jpg"` on that certificate. Suggested file names are in each entry's `slug`. To add another certificate, copy a line and change the text.

## Update professional information
Everything shown on the site comes from `config.js` (experience, projects, skills, qualifications, coverage, Bihar institutional projects, statistics). Contact details and the hero/about text are in `index.html`. The résumé is `assets/resume/Bittu-Kumar-Resume.pdf`.

## Testing checklist and what was actually tested
Automated browser tests (Playwright, headless Chromium) on a copy with temporary test images; the FormSubmit service was **mocked** for all feedback tests (this build environment cannot reach formsubmit.co).
- **Source (20 checks):** JavaScript syntax (`node --check`), balanced HTML, no duplicate IDs, all local file references resolve, no absolute paths (GitHub Pages safe), no unfinished or developer-facing wording, no audio code, no cursor styling or mouse-tracking code, no `_backup` folder, ZIPs or temporary files.
- **Feedback (52 checks):** every required/optional rule; name, message length and email validation; counter; all four optional-field combinations; exact messages; missing endpoint; HTTP 200 with `success:"false"`; HTTP 500; non-JSON; network failure; activation responses; request timeout with no retry; duplicate-click prevention; loading state; button restored; text preserved on failure; reset only after success; payload content; honeypot; rating clear control.
- **Site (49 checks):** intro, skip, replay; navigation; every in-page link landing with its heading clear of the fixed navigation; résumé view, download and missing-file message; themes and persistence; galleries and lightbox; content counts (10 projects × 4 slots, 5 employment entries, education, six equal credential tiles, eight locations, ten Bihar entries); reduced motion; no overflow.
- **Flow (25 checks):** intro runs once per session (about 4.6 s measured), never for direct section links, Escape skips; Back/Forward step between sections and keep fragments; direct links (desktop and mobile); back-to-top; GitHub-Pages-style sub-folder run with no errors or failed requests.
- **Accessibility, themes and widths (32 checks):** heading order, labels, accessible names, alt text, live regions, `aria-invalid`, visible keyboard focus, keyboard star rating, modal dialog behaviour; no unfinished wording in dark or light; no console errors; widths 360, 390, 768, 1024, 1366 and 1920 px (no overflow, clipping or navigation collisions).
- **Contrast:** WCAG AA calculated for the palette's text/background pairs; button fills behind white text use a blend of Electric and Royal Blue to reach 5:1.
- **Visual review** of rendered screenshots in dark, light, tablet and mobile.
- **Performance (headless, software rendering — not real-GPU numbers):** idle on the hero about 3 ms of main-thread work in 4 s; during a full scroll script ≈ 0.5 ms, style ≈ 0.6 ms and layout ≈ 0.15 ms per frame; total about 22 ms per frame in this environment. No 60 FPS claim is made.

## Known limitations
- Real email delivery was **not** re-tested in this release (see above); inbox delivery is only as reliable as FormSubmit.
- Not tested: Safari, Firefox, a real touch device, real-GPU frame rate, full W3C validation.
- Project photographs and certificate images have not been supplied yet; neutral placeholders are shown and nothing is fabricated.
- The résumé PDF is unchanged and still contains the old "19 districts" wording in two places; the website does not.
