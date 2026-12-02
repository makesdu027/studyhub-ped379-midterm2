# StudyHub — Oral Defense Q&A Guide & Technical Reference

**Project:** StudyHub — PED 379 Web Programming (Midterm 2)  
**Team Members:** Meiirzhan Kuantay (`240116027`), Aidar Aubenov (`240116033`), Miras Kadyrkhan (`240116074`)  
**Live App:** https://studyhub-ped379.pages.dev/  

This document prepares all three team members for instructor Q&A based strictly on the actual implemented code in `index.html`, `styles.css`, `app.js`, and verified results in `docs/TESTING-REPORT.md`.

---

## Part 1: 10 Likely Lecturer Questions & Model Answers

### Q1. Why did you build StudyHub with Vanilla HTML, CSS, and JavaScript instead of React or Bootstrap?
**Answer:**  
Course rules for PED 379 Midterm 2 require pure semantic HTML5, external CSS3, and Vanilla ES6+ JavaScript with zero third-party UI or JS frameworks. Avoiding external frameworks also keeps our bundle small and dependency-free on Cloudflare Pages while demonstrating core DOM manipulation (`document.createElement()`, `.textContent`, `addEventListener()`), native CSS custom properties (`:root`), CSS Grid/Flexbox, and standard `fetch()` async programming directly.

---

### Q2. How do you prevent Cross-Site Scripting (XSS) when rendering third-party Open Library API results and user inputs?
**Answer:**  
`app.js` contains **zero `innerHTML` calls**. Every guide card (`createGuideCardElement()`), book card (`createBookCardElement()`), and Study Queue row is constructed with `document.createElement()`, and all text strings — including API titles, authors, and subject tags — are assigned using `.textContent`, which automatically escapes HTML characters.

---

### Q3. Walk us through what happens in `fetchData()` when a user searches for a book.
**Answer:**  
1. Submitting `#api-search-form` or clicking a quick search chip triggers `fetchData()` with `event.preventDefault()` to avoid page reload.  
2. `buildApiRequestUrl(query, subject, limit, simulateError)` constructs the GET URL (`https://openlibrary.org/search.json?q=...&fields=...&limit=...` and optional `&subject=...`).  
3. If an older request is still running, `AbortController` cancels it, and a new abort timer starts using `REQUEST_TIMEOUT_MS = 12000` (12 seconds).  
4. `setApiUiState()` enters the loading state (showing `#api-loading-state` spinner/skeletons and disabling duplicate submissions).  
5. `await fetch(requestUrl, { signal })` fetches the JSON, checks `if (!response.ok)` to catch HTTP failures, parses `await response.json()`, and renders either `Success` cards (`renderApiResults(works)`) or `Empty` guidance (`#api-empty-state`). Network errors or timeouts route to `catch`, showing `#api-error-state` with `#api-retry-btn`.

---

### Q4. How did you handle race conditions, timeouts, and error recovery for external API calls?
**Answer:**  
We use an `AbortController` inside `fetchData()`. Starting a second search cancels any previous unfinished request so slow responses cannot overwrite newer results, and a timeout guard aborts calls exceeding `12000` ms (`REQUEST_TIMEOUT_MS`). For live testing during the defense, `#api-simulate-error-btn` routes temporarily to `SIMULATED_ERROR_ENDPOINT` (`https://api-demo-failure.invalid/search.json`) so the instructor can see the error banner and click **Retry Request** (`#api-retry-btn`) to recover cleanly with HTTP `200 OK`.

---

### Q5. What happens when an Open Library book does not have a cover image or returns a broken 1x1 pixel image?
**Answer:**  
Inside `createBookCardElement(book, index)`, when `cover_i` exists, we attach both `error` and `load` event listeners *before* setting `coverImg.src = "https://covers.openlibrary.org/b/id/" + cover_i + "-M.jpg?default=false"`. If `error` fires — or if the `load` check finds `naturalWidth <= 2` — JavaScript swaps the cover source cleanly to our local fallback SVG (`assets/images/book-placeholder.svg`) so card heights never collapse.

---

### Q6. Where is the Study Queue stored, and what happens if `localStorage` contains invalid JSON?
**Answer:**  
The Study Queue is persisted in browser `localStorage` under `STORAGE_KEY = 'studyhub_queue_v1'`. Both `loadStudyQueue()` (around `JSON.parse()`) and `saveStudyQueue()` (around `localStorage.setItem()`) are wrapped in `try/catch` blocks. If stored data is corrupted or browser storage is restricted, `loadStudyQueue()` safely returns an empty array `[]` instead of throwing an uncaught exception.

---

### Q7. Why does `<form id="resource-suggestion-form">` include the `novalidate` attribute?
**Answer:**  
Adding `novalidate` prevents inconsistent browser-default tooltip popups and ensures all 6 form fields run through our uniform client-side validation pipeline (`formRules` and `validateSingleRule(rule)` in `setupContactForm()`), including email validation with `EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`. Error messages appear inline next to each input and announce cleanly, and successful submission shows `#form-success-card` with a transparent notice that submission is validated locally in the browser rather than sent to a remote backend.

---

### Q8. How did you implement Canva visual consistency without losing real functionality?
**Answer:**  
In `styles.css`, our `:root` design tokens directly map our Canva palette (`--color-background: #F7F4EE`, `--color-primary: #30423B`, `--color-secondary: #CDD4C4`, `--color-accent: #E18267`, `--color-surface: #FFFFFF`, `--color-surface-subtle: #EFECE4`, `--color-text: #232A26`, `--color-muted: #5C625D`) alongside `Lora` serif headings and `DM Sans` UI typography. On mobile (`390px`), we matched the sticky 3-tab bottom bar layout while intentionally mapping the 3rd tab to `Books` (linked to `#api-explorer`) instead of a placeholder `Profile` icon, keeping every control functional.

---

### Q9. How does your responsive CSS behave across desktop, tablet, and mobile viewports?
**Answer:**  
`styles.css` combines CSS Grid, Flexbox, fluid typography (`--text-hero`, `--text-h2` using `clamp()`), and five `@media` breakpoints (`1200px`, `1024px`, `768px`, `560px`, and `374px`). Desktop (`1440px`) displays the desk hero photo (`hero-desk-canva.jpg` + `hero-scrim`), floating `.search-dock`, and side-by-side `.discovery-grid` panels. Tablet (`1024px`/`768px`) stacks panels smoothly, and mobile (`390px`/`320px`) hides the heavy hero background photo for fast reading, stacks buttons full-width, switches header links to `#menu-toggle`, and pins `.mobile-bottom-nav` (`Home`, `My queue #mobile-queue-count`, `Books`).

---

### Q10. What are the honest limitations and pending items in your current Midterm 2 submission?
**Answer:**  
1. Automated live browser QA (`docs/TESTING-REPORT.md`) ran in Chromium across `1440px`, `1024px`, `768px`, `390px`, and `320px` viewports with zero JS errors and zero horizontal overflow; physical Safari iOS, Firefox, and live VoiceOver/NVDA screen-reader audio passes were not automated.  
2. The suggestion form validates and previews locally in the browser with no backend server database.  
3. In metadata and repository workflow (`docs/COMPLIANCE-AUDIT.md`), course section, contact email placeholder, GitHub repository URL, and individual student commits are manual tasks outside the deployed static app.

---

## Part 2: Core Code Explanations (Quick Defense Cheat Sheet)

### 1. API Integration (`app.js`)
- **Base endpoint:** `OPEN_LIBRARY_ENDPOINT = 'https://openlibrary.org/search.json'` (public, keyless, CORS-enabled).
- **URL builder (`buildApiRequestUrl(query, subject, limit, simulateError)`):** Builds `https://openlibrary.org/search.json?q=<query>&fields=key,title,author_name,first_publish_year,edition_count,cover_i,subject&limit=<6|9|12>` plus optional `&subject=`. Using `fields=` keeps responses small and fast.
- **Cover resolution:** Uses `https://covers.openlibrary.org/b/id/${cover_i}-M.jpg?default=false` when `cover_i` exists, with pre-attached `error` and `load` (`naturalWidth <= 2`) fallbacks to `assets/images/book-placeholder.svg`.
- **Guide-to-API bridge:** Each item in `CURATED_GUIDES` (`9` entries) defines an `apiQuery`, allowing *"Find Related Books"* buttons to trigger real Open Library searches automatically.

### 2. `async/await` & `fetch()` State Flow (`fetchData()` + `setApiUiState()`)
- **Non-blocking network calls:** `fetchData()` marks itself `async`, prevents default form submission (`event.preventDefault()`), and awaits `fetch(requestUrl, { signal })` and `response.json()`.
- **HTTP verification:** `fetch()` only rejects on network failures, so `fetchData()` explicitly checks `if (!response.ok)` before parsing JSON.
- **Request safety:** `AbortController` cancels superseded in-flight requests and enforces `REQUEST_TIMEOUT_MS = 12000`.
- **UI State Machine (`setApiUiState()`):** Coordinates `loading` (`#api-loading-state`), `success` (`#api-results-grid`), `empty` (`#api-empty-state`), and `error` (`#api-error-state` + `#api-retry-btn`) inside `try / catch / finally`.

### 3. `localStorage` Persistence (`studyhub_queue_v1`)
- **Schema & key:** Saved as JSON array under `STORAGE_KEY = 'studyhub_queue_v1'`.
- **Read/write helpers:** `loadStudyQueue()` safely parses stored items inside `try/catch`; `saveStudyQueue()` serializes updates inside `try/catch`.
- **Synchronized UI:** Calling `toggleQueueItem(item)`, `toggleQueueCompleted(itemId)`, `removeQueueItem(itemId)`, or `clearStudyQueue()` saves state, calls `renderStudyQueue()` and `syncQueueDependents()`, updating button labels across guides, books, progress counters, and `#mobile-queue-count`.

### 4. Form Validation (`setupContactForm()` + `formRules`)
- **Controlled submission:** `#resource-suggestion-form` uses `novalidate` and intercepts submit via `addEventListener('submit', ...)` + `event.preventDefault()`.
- **Rule engine:** `formRules` and `validateSingleRule(rule)` validate all 6 inputs (including regex email checking via `EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`), highlighting invalid fields and displaying clear error messages.
- **Outcome transparency:** Once all rules pass, `#form-success-card` presents a verified local summary without claiming backend server persistence.

### 5. Responsive Design (`index.html` + `styles.css`)
- **CSS Architecture:** External `styles.css` defines Canva palette tokens (`:root`), flexible CSS Grid/Flexbox containers, and responsive `@media (max-width: ...)` rules at `1200px`, `1024px`, `768px`, `560px`, and `374px`.
- **Navigation adaptation:** Desktop shows inline links inside `#primary-navigation` (`.section` observer via `main section[id]` in `setupNavigation()`); mobile toggles a drawer with `#menu-toggle` and renders `.mobile-bottom-nav` (`Home`, `My queue`, `Books`).
- **Verified viewports:** Confirmed `0` horizontal overflow in live Chromium checks across `1440px`, `1024px`, `768px`, `390px`, and `320px`.
