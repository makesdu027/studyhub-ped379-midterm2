# StudyHub — Academic Resource Discovery & Personal Study Planner

> **Course:** PED 379 — Web Programming  
> **Assignment:** Midterm 2 Project  
> **Section:** <!-- METADATA:SECTION:START -->`03`<!-- METADATA:SECTION:END -->

---

## 1. Project Overview

**StudyHub** is a responsive, accessible educational web application built with semantic **HTML5**, external **CSS3**, and **Vanilla ES6+ JavaScript**. It helps university students, school students, and independent learners search curated study guides, query real published textbooks through the public **Open Library Search REST API**, organize materials inside a local **Personal Study Queue**, and submit validated resource suggestions.

---

## 2. Problem Statement

Students frequently waste study time jumping between cluttered university portals, disorganized browser bookmarks, and disconnected note lists while preparing for exams or starting new courses. Many academic directories also require accounts or overwhelm learners with dense interfaces, making it harder to quickly locate foundational guides and credible textbooks.

---

## 3. Proposed Solution

StudyHub unifies three core student workflows inside one minimalist editorial SaaS workspace:
1. **Curated Guide Discovery:** Fast keyword search and discipline filtering over structured local study guides.
2. **Live Textbook Lookup:** Real-time querying of the Open Library Search REST API (`fetch()`, `async/await`, `try/catch`) with transparent Loading, Success, Empty, Error, and Retry states.
3. **Personal Study Queue:** One-click bookmarking of guides and live API books into a persistent browser checklist (`localStorage`), paired with a strictly client-validated Resource Suggestion form.

---

## 4. Target Audience

- **University Students:** Preparing literature reviews, problem sets, and exam study plans across STEM and humanities courses.
- **High School / Secondary Students:** Exploring introductory study guides and reference books across core school subjects.
- **Independent Learners:** Self-directed learners building structured reading queues without needing an external account.

---

## 5. Main Features

- **Responsive Navigation & Mobile Menu:** Sticky top bar with active-section scroll spy, live study queue counter badge, accessible hamburger toggle, and `Escape`/outside-click closing.
- **Curated Study Library:** 9 sample academic guides across 5 categories (`Computer Science`, `Mathematics`, `Natural Sciences`, `Humanities`, `Study Skills`) with live keyword search, pill filtering, empty-state reset, and cross-feature "Find Related Books" buttons.
- **Live Open Library API Explorer:** Asynchronous search over `https://openlibrary.org/search.json` with subject filter, result count selector, quick-query demo buttons, telemetry bar (state, endpoint, total matches), book cover fallbacks, **Simulate Request Error** demo button, and working **Retry Request** recovery.
- **Personal Study Queue:** Persistent `localStorage` queue combining saved curated guides and live API books, complete with completion checkboxes, progress bar, status filter (`All` / `To Study` / `Completed`), individual item removal, and Clear Queue action.
- **Client-Side Form Validation:** Accessible 6-field suggestion/support form using `event.preventDefault()`, custom JavaScript validation rules (required, trimmed length, email pattern, select validation, checkbox consent, live character counter), `aria-invalid` states, inline error messages, and local preview confirmation without pretending to write to a backend database.

---

## 6. Technology Stack

Strict adherence to PED 379 Midterm 2 mandatory technical rules:
- **HTML5:** Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<form>`, `<footer>`), zero inline CSS/JS, zero inline `on*` event attributes.
- **CSS3:** External `styles.css`, CSS custom properties (`:root`), Flexbox, CSS Grid, responsive `clamp()` typography, `@media` queries, `:focus-visible` accessibility rings, and `prefers-reduced-motion`.
- **Vanilla ES6+ JavaScript:** External `app.js` encapsulated in an IIFE (`'use strict'`), DOM manipulation via `createElement` + `textContent`, `addEventListener()`, `fetch()`, `Promises`, `async/await`, `AbortController`, and `try/catch/finally`.
- **Zero Prohibited Frameworks/Libraries:** No React, Bootstrap, Tailwind, jQuery, Vue, Angular, or third-party npm packages.

---

## 7. API Information & Endpoint

- **Provider:** [Open Library](https://openlibrary.org/developers/api) (Internet Archive)
- **Authentication:** None required (public, no API key or secret)
- **CORS Support:** Browser-accessible (`Access-Control-Allow-Origin: *`)
- **Primary Endpoint:**
  ```text
  https://openlibrary.org/search.json?q=<query>&fields=key,title,author_name,first_publish_year,edition_count,cover_i,subject&limit=<6|9|12>
  ```
- **Optional Query Parameter:** `&subject=<computer science|mathematics|physics|biology|history|economics>`
- **Book Cover Images (Optional):**
  ```text
  https://covers.openlibrary.org/b/id/<cover_i>-M.jpg
  ```
  *(Automatically falls back to `assets/images/book-placeholder.svg` when `cover_i` is missing or fails to load.)*

---

## 8. Application Architecture

1. **`index.html`:** Declares semantic document structure, accessible labels, empty container mount points (`#resources-grid`, `#api-results-grid`, `#queue-list`), state containers (Loading/Empty/Error), and form inputs.
2. **`styles.css`:** Implements the visual tokens from `DESIGN-SPECIFICATION.md`, grid/flex responsiveness, component states (`.is-active`, `.is-hidden`, `.is-invalid`, `.is-valid`, `.is-completed`), and animations.
3. **`app.js`:** Manages centralized in-memory `state` synchronized with `localStorage`, delegates user events via `addEventListener()`, validates forms and API searches with `event.preventDefault()`, executes `fetchData()` asynchronously, and safely creates DOM nodes with `textContent`.

---

## 9. Project Directory Structure

```text
studyhub-ped379-midterm2/
├── index.html
├── styles.css
├── app.js
├── project-metadata.json
├── README.md
├── AGENTS.md
├── DESIGN-SPECIFICATION.md
├── .gitignore
├── assets/
│   ├── icons/
│   │   └── studyhub-logo.svg
│   └── images/
│       ├── book-placeholder.svg
│       ├── hero-desk-canva.jpg
│       └── hero-study-workspace.svg
├── presentation/
│   ├── DEFENSE-QA.md
│   ├── SPEAKER-NOTES.md
│   ├── StudyHub-Project-Defense.pdf
│   └── StudyHub-Project-Defense.pptx
├── scripts/
│   └── sync-metadata.py
└── docs/
    ├── CANVA-COMPARISON-REPORT.md
    ├── COMPLIANCE-AUDIT.md
    ├── TESTING-REPORT.md
    ├── PRESENTATION-SCRIPT.md
    └── ORAL-DEFENSE-QA.md
```

---

## 10. Installation & Local Execution Instructions

No dependencies or build steps are required.

### Option A: Python Built-in HTTP Server (Recommended)
1. Clone or extract the project folder:
   ```bash
   cd studyhub-ped379-midterm2
   ```
2. Start a local static web server:
   ```bash
   python3 -m http.server 8080
   ```
3. Open `http://localhost:8080` in your browser.

### Option B: VS Code Live Server
1. Open the project folder in VS Code.
2. Right-click `index.html` and choose **Open with Live Server**.

### Option C: Direct File Preview
Open `index.html` directly in a modern browser (all assets and scripts work without ES module CORS issues, though an active internet connection is required for live Open Library API searches).

---

## 11. Browser Compatibility & Responsive Design

- **Tested Target Browsers:** Modern Chromium (Chrome / Edge), Firefox, and Safari (desktop & mobile).
- **Responsive Breakpoints Verified:**
  - `1440px` Desktop (12-column proportions, 4-column features, multi-column API & guide grids)
  - `1024px` Laptop (2-column features, adaptive 2-row API toolbar)
  - `768px` Tablet (collapsed mobile navigation drawer, stacked Hero & Contact layout)
  - `390px` Mobile (single-column cards, full-width primary action buttons)
  - `320px` Small Mobile (zero horizontal overflow via `min(100%, 300px)` grid sizing and `overflow-wrap: anywhere`)

---

## 12. Group Members

> **Metadata Sync:** Team members and project links are managed centrally in [`project-metadata.json`](project-metadata.json) and synchronized across `index.html`, `styles.css`, `app.js`, `README.md`, and `DESIGN-SPECIFICATION.md` via `python3 scripts/sync-metadata.py`.

<!-- METADATA:MEMBERS:START -->
| Member | Full Name | Student ID | Role |
| --- | --- | --- | --- |
| **Member 1** | `Meiirzhan Kuantay` | `240116027` | Semantic HTML5, Vanilla JS & Open Library API Lead (AI-assisted drafting, student-verified) |
| **Member 2** | `Aidar Aubenov` | `240116033` | Canva Design & Responsive CSS3 Lead (AI-assisted drafting, student-verified) |
| **Member 3** | `Miras Kadyrkhan` | `240116074` | QA Testing, Debugging & Documentation Lead (AI-assisted drafting, team-coordinated) |
<!-- METADATA:MEMBERS:END -->

### Individual Responsibility & Contribution Breakdown
The team divided ownership across the six core project areas (with transparent AI assistance disclosed in Section 16; each member is responsible for reviewing, verifying, committing on GitHub, and defending their assigned areas):
- **Design and Canva (`Aidar Aubenov`):** Desktop (`1440px`) and mobile (`390px`) Canva design alignment, palette/typography selection, and visual layout review.
- **HTML Structure (`Meiirzhan Kuantay`):** Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<form>`, `<footer>`), accessible `<label for>` bindings, ARIA attributes, and footer metadata integration.
- **CSS and Responsive Design (`Aidar Aubenov`):** External `styles.css` design tokens (`:root`), CSS Grid and Flexbox layouts, mobile drawer, sticky bottom navigation bar, and zero-overflow responsive breakpoints (`1440px` down to `320px`).
- **JavaScript and API Integration (`Meiirzhan Kuantay`):** Vanilla ES6+ modular IIFE architecture in `app.js`, curated guide search/filtering, `localStorage` Personal Study Queue, client-side form validation (`event.preventDefault()`), and Open Library REST API integration (`fetch()`, `async/await`, `AbortController`, `try/catch/finally`).
- **Testing and Debugging (`Miras Kadyrkhan`):** Verification of static syntax checks, API Loading/Success/Empty/Error/Retry states, form validation error/success workflows, `localStorage` persistence, and responsive viewport checks.
- **Documentation and Presentation (`Miras Kadyrkhan`, coordinated across all 3 members):** Consolidating `README.md`, testing/compliance documentation, speaker notes, and 5-minute group presentation/oral defense preparation.

---

## 13. Submission Links, Repository & Moodle Packaging

<!-- METADATA:LINKS:START -->
- **Canva Design Link:** https://canva.link/bljngs3vaw0ktv7
- **GitHub Repository Link:** https://github.com/makesdu027/studyhub-ped379-midterm2
- **Live Deployed Application Link:** https://studyhub-ped379.pages.dev
<!-- METADATA:LINKS:END -->

- **Team Contact Email:** `240116027@sdu.edu.kz`

### Metadata Synchronization & Moodle ZIP Verification
All student metadata (`section`, `contactEmail`, `links`, and `members`) is stored centrally in [`project-metadata.json`](project-metadata.json) and synchronized automatically across `index.html`, `styles.css`, `app.js`, `scripts/sync-metadata.py`, `README.md`, and `DESIGN-SPECIFICATION.md` using Python 3 standard library only:
```bash
python3 scripts/sync-metadata.py --check
python3 scripts/sync-metadata.py --zip
```

### Authentic Team GitHub Workflow (Required Before Final Grading)
The public repository [`makesdu027/studyhub-ped379-midterm2`](https://github.com/makesdu027/studyhub-ped379-midterm2) is created as public, and all three members must push authentic, incremental commits using their **own** GitHub accounts as collaborators (never spoofed or fabricated commit history):
1. **Meiirzhan Kuantay (`240116027`):** Initialize Git (`git init`, `git branch -M main`), add the remote (`git remote add origin https://github.com/makesdu027/studyhub-ped379-midterm2.git`), and push verified `index.html`, `app.js`, and core structure commits from your own GitHub account.
2. **Aidar Aubenov (`240116033`):** Accept collaborator invite on GitHub, clone/pull the repository using your own GitHub account, verify/refine `styles.css`, `assets/`, and `DESIGN-SPECIFICATION.md` against the Canva mockup, and push your commits.
3. **Miras Kadyrkhan (`240116074`):** Accept collaborator invite on GitHub, clone/pull the repository using your own GitHub account, run verification checks and review `README.md`, `docs/`, and `presentation/`, and push your commits.

---

## 14. Testing Summary

Detailed test procedures, Canva visual comparison results, and official rubric compliance audits are documented in [`docs/CANVA-COMPARISON-REPORT.md`](docs/CANVA-COMPARISON-REPORT.md), [`docs/TESTING-REPORT.md`](docs/TESTING-REPORT.md), and [`docs/COMPLIANCE-AUDIT.md`](docs/COMPLIANCE-AUDIT.md).

---

## 15. Known Limitations

1. **No Backend Persistence for Suggestion Form:** Submitting the "Suggest a Resource" form validates inputs in JavaScript and displays a confirmed local summary preview; it does not send emails or persist submissions to a remote database.
2. **Local Browser Study Queue:** Saved Study Queue items persist via `localStorage` on the user's current browser/device only and do not sync across devices.
3. **External API Dependency:** Live book search requires internet connectivity and availability of Open Library's public endpoint; offline environments will trigger the handled Error State.
4. **Canva Sharing & GitHub Push Sync:** `https://canva.link/bljngs3vaw0ktv7` redirects to a Canva `/edit` URL gated behind Cloudflare/Canva access controls; the team should verify **Anyone with the link → Can view** is active for instructors. In addition, the newly created public GitHub repository (`https://github.com/makesdu027/studyhub-ped379-midterm2`) is currently empty until all three students push their authentic commits, and the live Cloudflare Pages site (`https://studyhub-ped379.pages.dev`) should be redeployed after pushing so live, GitHub, and Moodle ZIP match identically.

---

## 16. AI Assistance Disclosure

AI coding, verification, and documentation assistance was used transparently during the preparation of this project. To avoid misrepresenting AI-assisted work as solely unassisted student coding, the exact division between AI assistance and student work is documented below:

- **Planning & Architecture (AI-Assisted, Team-Approved):** AI assisted in structuring the educational problem statement, feature scope, repository layout, and separation of concerns across `index.html`, `styles.css`, `app.js`, and `scripts/sync-metadata.py`.
- **Design & Visual Assets (Student Reference + AI Translation):** The student team provided the Canva visual reference (`https://canva.link/bljngs3vaw0ktv7`), and AI assisted in extracting matching palette/typography tokens into `DESIGN-SPECIFICATION.md`, styling `styles.css`, and generating matching SVG/hero visual assets (`assets/images/hero-desk-canva.jpg`, `assets/images/book-placeholder.svg`).
- **Code Generation & Refinement (AI-Drafted, Student-Reviewed):** AI drafted and refined the semantic HTML5 structure, CSS3 responsive layout, `app.js` state management, Open Library `fetchData()` pipeline, `localStorage` queue persistence, client-side validation rules, and metadata synchronization utility.
- **Debugging & Automated Testing (AI-Assisted Execution):** AI assisted in identifying and verifying edge cases (overlapping request cancellation via `AbortController`, `320px` small-mobile overflow prevention, missing book cover fallbacks, accessible `aria-live` updates, static syntax checks, and headless Chromium checks).
- **Documentation & Defense Preparation (AI-Drafted, Team-Verified):** AI assisted in drafting `README.md`, `AGENTS.md`, `DESIGN-SPECIFICATION.md`, testing/audit reports, presentation slide materials, and oral defense study notes.

**Student Contributions & Accountability Statement:**  
The student team (**Meiirzhan Kuantay**, **Aidar Aubenov**, and **Miras Kadyrkhan**) supplied and confirmed all official course/team metadata (Section `03`, names, IDs, contact email, Canva link, GitHub repository, and role split), approved design and architecture decisions, and owns the final review, authentic GitHub commit workflow, live Cloudflare Pages deployment, 5-minute group presentation, and individual oral defense of all source files (`index.html`, `styles.css`, `app.js`).
