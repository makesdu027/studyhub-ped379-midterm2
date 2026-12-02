# StudyHub — 5-Minute Group Presentation Script (PED 379 Midterm 2)

**Format:** Live browser demonstration (`http://localhost:8080` or deployed site) + Canva frame / GitHub repository tab open in secondary browser tabs.  
**Participants:** Member 1, Member 2, and Member 3 (all three members speak and interact live).

---

## Segment 1 (0:00 – 0:40): Project Purpose & Target Users
**Speaker:** Member 1  
**On Screen:** Top of StudyHub (`#overview` Hero section at `1440px` desktop).

- **Actions:** Point cursor smoothly over the headline, CTA buttons, and Hero metrics (`9 Guides`, `Live JSON Connected`, `0 Saved`).
- **What to Say:**
  > "Good morning/afternoon. Our project is **StudyHub**, an educational resource discovery and personal study planning web application built strictly with semantic HTML5, external CSS3, and Vanilla ES6+ JavaScript.  
  > University students, high school learners, and independent self-learners often lose focus switching between fragmented course portals, disconnected bookmarks, and unorganized to-do lists. StudyHub solves this by combining three tools inside one calm workspace: curated study guides, live textbook search powered by the Open Library REST API, and a persistent browser Study Queue."

---

## Segment 2 (0:40 – 1:20): Canva Design & Implemented Interface
**Speaker:** Member 2  
**On Screen:** Briefly switch to the team's Canva design tab (`DESIGN-SPECIFICATION.md` layout), then switch back to the live StudyHub desktop page and scroll through `#features` and `#resources`.

- **Actions:**
  1. Show Canva `1440px` desktop & `390px` mobile frames alongside `DESIGN-SPECIFICATION.md`.
  2. Switch back to live StudyHub.
  3. Under **Explore curated study guides** (`#resources`), click the **Mathematics** category pill, then type `"eigenvalues"` into `#resource-search-input`, then click **Reset Filters** (`#resource-clear-btn`).
- **What to Say:**
  > "We designed our visual system first in Canva using an Academic Editorial palette—Oxford Navy `#1E3A8A` for primary actions, Scholarly Teal `#0F766E` for status feedback, and balanced whitespace on a `1200px` 12-column grid.  
  > Every token in `styles.css` maps directly to `DESIGN-SPECIFICATION.md`. Notice how the Curated Study Library dynamically filters our 9 sample guides by discipline and keyword—for example, selecting **Mathematics** narrows to 2 guides, and typing `eigenvalues` isolates the Linear Algebra guide without reloading the page."
- **Expected Result:** `#resource-results-count` updates from `Showing 9 of 9 curated guides` -> `Showing 2 of 9` -> `Showing 1 of 9` -> `Showing 9 of 9`.

---

## Segment 3 (1:20 – 2:00): Responsive Desktop & Mobile Design
**Speaker:** Member 2  
**On Screen:** Open Browser DevTools (`Cmd+Opt+I` / `F12`) -> Toggle Device Toolbar -> Switch viewport to **`390x844`** (Mobile).

- **Actions:**
  1. Show the stacked Hero layout and full-width buttons at `390px` (confirm zero horizontal scrollbar).
  2. Click the hamburger toggle button (`#menu-toggle`).
  3. Click **Suggest Resource** inside the opened mobile drawer.
- **What to Say:**
  > "Our CSS Grid and Flexbox rules adapt seamlessly across `1440px`, `1024px`, `768px`, `390px`, and even `320px` small mobile screens with zero horizontal overflow. At `900px` and below, the navigation collapses into an accessible mobile drawer (`aria-expanded`), and clicking any link closes the drawer and scrolls smoothly to that section."
- **Expected Result:** Drawer opens cleanly, closes automatically when **Suggest Resource** is clicked, and lands at `#contact`. Switch DevTools back to `1440px` desktop for Member 1/3.

---

## Segment 4 (2:00 – 2:50): Client-Side Form Validation
**Speaker:** Member 1  
**On Screen:** `#contact` (**Suggest a learning resource** form).

- **Actions:**
  1. Click **Validate & Preview Submission** (`#contact-submit-btn`) immediately with an empty form.
  2. Fill Name: `Amina Kassym`, Email: `not-an-email`, Category: `Computer Science`, Type: `Recommend a Textbook`, Message: `Too short`, leave consent unchecked -> click Submit.
  3. Fix Email to `amina@university.edu`, expand Message to `Introduction to Algorithms textbook guide for sophomore CS students.`, check the consent box, and click **Validate & Preview Submission**.
- **What to Say:**
  > "Our form uses `novalidate` so JavaScript controls validation consistently via `event.preventDefault()`—meaning the page never reloads. Submitting empty highlights all six required rules with custom accessible `role="alert"` messages. Entering an invalid email or short message gives exact guidance, including a live character count (`9/15 entered`). Once valid, StudyHub renders an accessible confirmation summary locally and transparently states that no backend server stores personal data."
- **Expected Result:** Error alerts appear inline on invalid fields; on valid submission, `#form-success-card` appears with Amina's details and the form resets cleanly.

---

## Segment 5 (2:50 – 4:10): Live REST API Request, JSON Data, Loading & Error Handling
**Speaker:** Member 3  
**On Screen:** Scroll up to `#api-explorer` (**Search real academic books via Open Library**).

- **Actions:**
  1. Click **Linear Algebra** quick chip (`[data-api-topic="linear algebra"]`) — point out the **Loading…** spinner/skeleton transition -> **`200 OK`** badge, endpoint URL, and `numFound` match count.
  2. Click **Save to Queue** on the first book card, scroll briefly to `#study-queue` or point to the `Study Queue 1` badge in the header, and check off the item (`1 of 1 completed`).
  3. Scroll back to `#api-explorer` and click **Test Empty Result** chip (`zxq998877notfound`) -> show **`0 Matches`** empty state.
  4. Click **Simulate Request Error** (`#api-simulate-error-btn`) -> show **`Request Failed`** error card.
  5. Click **Retry Request** (`#api-retry-btn`) -> confirm live Open Library results return (`200 OK`).
- **What to Say:**
  > "In the Live API Explorer, `fetchData()` queries Open Library's public keyless endpoint (`https://openlibrary.org/search.json`) using `fetch()`, `async/await`, `response.ok`, and `response.json()` inside a `try/catch/finally` block with an `AbortController` timeout.  
  > Clicking **Linear Algebra** triggers the loading skeleton and renders real parsed JSON books—built exclusively with `document.createElement()` and `.textContent` to avoid HTML injection. Students can save any book directly into their `localStorage` Study Queue.  
  > We also handle every edge case: searching a non-existent string triggers the **Empty State** (`0 Matches`), simulating a network failure enters `catch` to display a clear **Error State**, and clicking **Retry Request** recovers seamlessly."
- **Expected Result:** Every API state (Loading, Success, Empty, Error, Retry) is demonstrated live in ~80 seconds.

---

## Segment 6 (4:10 – 5:00): Development Workflow, GitHub & Division of Responsibilities
**Speaker:** Member 3 (wraps up with all members visible)  
**On Screen:** Switch to the team's GitHub repository tab showing `README.md`, `AGENTS.md`, `DESIGN-SPECIFICATION.md`, and incremental commit history.

- **Actions:** Show the clean folder structure and commit log on GitHub.
- **What to Say:**
  > "Our repository includes full documentation (`README.md`, `AGENTS.md`, `DESIGN-SPECIFICATION.md`), an honest AI assistance disclosure, and `.gitignore` hygiene with zero third-party packages.  
  > We divided responsibilities cleanly: Member 1 led semantic HTML5, accessibility, and form markup; Member 2 led the Canva specification, CSS3 design system, and responsive testing; and Member 3 led Vanilla ES6+ JavaScript, form validation, Open Library REST API error handling, and queue state—while all three of us tested and reviewed the entire codebase together. Thank you, we are ready for technical defense questions."
