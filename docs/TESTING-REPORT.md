# StudyHub — Testing & QA Verification Report (PED 379 Midterm 2)

## 1. Scope & Test Environment

All final compliance verification checks below were executed directly against the updated local source files (`index.html`, `styles.css`, `app.js`, `project-metadata.json`, `README.md`, `DESIGN-SPECIFICATION.md`, `scripts/sync-metadata.py`, and `assets/`) served via Python's built-in HTTP server (`python3 -m http.server 8765 --bind 127.0.0.1`) and tested in a live Chromium browser environment alongside CLI syntax, static HTML/CSS/JS audit, and metadata-sync checks.

---

## 2. Static Syntax, Metadata Sync & Security Verification

Executed via `node --check app.js`, `python3 -m py_compile scripts/sync-metadata.py`, `python3 scripts/sync-metadata.py --check`, and static HTML/CSS/JS inspection:

| Check | Command / Method | Observed Result | Status |
| --- | --- | --- | --- |
| JavaScript syntax | `node --check app.js` | Exit code `0`, zero syntax errors | **PASS** |
| Python metadata utility syntax | `python3 -m py_compile scripts/sync-metadata.py` | Exit code `0`, compiled cleanly | **PASS** |
| Central metadata sync & placeholder check | `python3 scripts/sync-metadata.py --check` | Exit code `0`; `All manual placeholders in project-metadata.json are filled.` | **PASS** |
| Project documentation headers | Read lines 1–10 of `index.html`, `styles.css`, `app.js`, `scripts/sync-metadata.py` | All 4 headers synced with `Meiirzhan Kuantay, Aidar Aubenov, Miras Kadyrkhan`, IDs `240116027, 240116033, 240116074`, and `Section: 03` | **PASS** |
| No inline JS / CSS / `onclick` | HTMLParser audit of `index.html` | Zero `on*` attributes, zero `style` attributes, zero `<style>`, zero inline `<script>` | **PASS** |
| Semantic HTML5 tags & unique IDs | HTMLParser audit of `index.html` | `74` unique IDs (`0` duplicates); `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<form>`, `<label>`, `<input>`, `<button>`, `<footer>` present | **PASS** |
| Accessible `<label for>` & JS ID targets | Matched all `for="..."` and `document.getElementById(...)` against HTML IDs | `10` of `10` `<label for>` targets matched; `58` of `58` JS `getElementById` targets matched | **PASS** |
| Local asset existence | Checked all `assets/...`, `styles.css`, and `app.js` references across HTML/CSS/JS | All `5` referenced local files verified non-empty on disk (`assets/icons/studyhub-logo.svg`, `assets/images/book-placeholder.svg`, `assets/images/hero-desk-canva.jpg`, `styles.css`, `app.js`) | **PASS** |
| CSS syntax balance, breakpoints & `:root` tokens | Brace balance + token + `@media` scan in `styles.css` | `277` `{` = `277` `}`; all 8 Canva palette tokens present; 6 `@media` queries (`prefers-reduced-motion`, `1200px`, `1024px`, `768px`, `560px`, `374px`) | **PASS** |
| Mandatory JS patterns & XSS safety | Pattern scan in `app.js` | `event.preventDefault()`, `async function fetchData`, `await fetch(`, `response.ok`, `await response.json()`, `try/catch/finally`, `AbortController`, `localStorage`, `addEventListener()`, `createElement()`, `.textContent` present; zero `innerHTML` | **PASS** |
| Prohibited frameworks | HTML/JS scan | Zero prohibited frameworks or CDN dependencies | **PASS** |
| Unresolved submission placeholders | Core file scan (`index.html`, `styles.css`, `app.js`, `README.md`, `DESIGN-SPECIFICATION.md`, `project-metadata.json`) | `0` unresolved submission placeholders remaining | **PASS** |

---

## 3. Live Browser Functional & UI Testing (Final Run)

Tested at `http://127.0.0.1:8765/` in Chromium across desktop (`1440x900`), tablet (`768x1024`), mobile (`390x844`), and small mobile (`320x568`).

### 3.1 Initial Load, Console Health & Footer Metadata
- **HTTP Response:** `200 OK` on `http://127.0.0.1:8765/` and `assets/images/hero-desk-canva.jpg` (`1280x405` rendered).
- **Console / Page Errors:** `0` JavaScript console errors observed across the entire browser session.
- **Footer Metadata Sync (Verified in DOM):** Confirmed `Section: 03`, `Team Members: Meiirzhan Kuantay, Aidar Aubenov, Miras Kadyrkhan`, and `Contact: 240116027@sdu.edu.kz`.
- **Initial Live API Request (`"data structures"`):** Returned `#api-state-badge` = `200 OK`, `#api-total-found` = `8,227 (showing 6)`, and `6` `.book-card` items rendered dynamically.

### 3.2 Curated Guides Search & Category Filtering (`#resources`)
- **Initial Display:** `9` `.resource-card` items (`Showing 9 of 9 curated guides`).
- **Category Filter (`Mathematics`):** Filtered dynamically to `2` cards (`Showing 2 of 9 curated guides`).
- **Keyword Search (`"eigenvalues"`):** Narrowed to `1` matching card (`Showing 1 of 9 curated guides`).
- **Reset Button (`#resource-clear-btn`):** Restored `Showing 9 of 9 curated guides`.

### 3.3 Live REST API Explorer (`#api-explorer`)
- **Loading -> Success (`Linear Algebra` quick chip):** Observed `#api-state-badge` transition through `Loading…` to `200 OK` with `#api-total-found` = `4,863 (showing 6)` and `6` `.book-card` items.
- **Empty Result State (`"zxq998877notfound"`):** `#api-state-badge` displayed `0 Matches`, `#api-total-found` displayed `0`, and `#api-empty-state` became visible.
- **Empty Reset (`#api-empty-reset-btn`):** Loaded `computer science` books (`200 OK`, `71,476 (showing 6)`, `6` `.book-card` items).
- **Simulated Network Error (`#api-simulate-error-btn`):** `#api-state-badge` displayed `Request Failed` and `#api-error-state` became visible.
- **Retry Recovery (`#api-retry-btn`):** Recovered cleanly to `#api-state-badge` = `200 OK` (`71,476 (showing 6)`, `6` `.book-card` items).

### 3.4 Personal Study Queue (`#study-queue`)
- **Mixed Sources:** Saved 1 curated guide and 1 live API book; `#nav-queue-count` = `2` and `#queue-progress-text` = `0 of 2 completed`.
- **Completion Toggle:** Checking 1 item updated `#queue-progress-text` to `1 of 2 completed`.
- **Reload Persistence (`localStorage`):** Reloading the page preserved `#nav-queue-count` = `2` and `#queue-progress-text` = `1 of 2 completed`.
- **Clear Queue (`#queue-clear-btn`):** Cleared all items cleanly (`#nav-queue-count` = `0`, `#queue-progress-text` = `0 of 0 completed`).

### 3.5 Client-Side Form Validation (`#contact`)
- **Empty Submission:** Prevented reload and displayed all `6` custom error alerts (`#contact-name-error`, `#contact-email-error`, `#contact-category-error`, `#contact-type-error`, `#contact-message-error`, `#contact-consent-error`).
- **Invalid Email & Short Message (`"not-an-email"`, `"Too short"`):** Displayed `"Enter a valid email address (for example, name@university.edu)."` and `"Please write at least 15 characters (9/15 entered)."`.
- **Valid Submission (`Amina Kassym`):** Rendered `#form-success-card` (`Submission validated locally`) and reset all `6` form fields cleanly.

### 3.6 Responsive Layout, Overflow & External Links
- **Zero Horizontal Shift (`1440x900`, `768x1024`, `390x844`, `320x568`):** `html`, `body`, `header`, `main`, and `footer` widths matched each viewport (`1440`, `768`, `390`, `320`) with `0` horizontal wheel shift.
- **Mobile Navigation (`390x844`):** `.mobile-bottom-nav` confirmed visible; `#menu-toggle` toggled `aria-expanded` `"false" -> "true"` (opening `#primary-navigation`) -> `"false"` after clicking a link.
- **Live Cloudflare Pages (`https://studyhub-ped379.pages.dev`):** `HTTP 200` reachable, but currently still serves the pre-update build (`Section: [Section number]`, `Contact (Placeholder): studyhub-team@university.example`) and needs redeployment after GitHub push.
- **GitHub Repository (`https://github.com/makesdu027/studyhub-ped379-midterm2`):** Verified via GitHub API (`HTTP 200`, `"visibility": "public"`), currently empty (`409 Git Repository is empty` on `/commits`).
- **Canva Link (`https://canva.link/bljngs3vaw0ktv7`):** Redirects (`301`) to `/edit`; editor screenshot confirmed the 2-slide desktop/mobile design, while unauthenticated `curl` returned `403` (`cf-mitigated: challenge`) and host telemetry flagged `www.canva.com` in `blocked_origins` (public viewability without login must be verified manually by the team).

---

## 4. What Was Not Automated / Remaining Manual Actions

- **Physical Safari iOS / Firefox browser checks** and **live screen-reader audio playback** (NVDA / VoiceOver) were not automated.
- **GitHub push & team commits:** All 3 team members must push authentic incremental commits to `https://github.com/makesdu027/studyhub-ped379-midterm2`.
- **Canva public `/view` permission:** Confirm **Anyone with the link → Can view** in Canva Share settings.
- **Cloudflare Pages redeploy:** Redeploy `https://studyhub-ped379.pages.dev` so live production matches the updated files and Moodle ZIP.
