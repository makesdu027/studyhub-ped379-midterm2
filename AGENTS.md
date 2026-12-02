# AGENTS.md — Engineering & AI Agent Governance Rules

This file defines mandatory technical, architectural, testing, and documentation rules for any AI assistant or contributor working on the **StudyHub (PED 379 Midterm 2)** repository.

---

## 1. Project Purpose

**StudyHub** is an original educational web application designed for university students, school students, and independent learners. It allows learners to:
- Explore and filter curated local study guides by academic category and keyword.
- Query real, published textbooks and academic works from the public Open Library REST API.
- Save guides and API-discovered books into a persistent client-side Personal Study Queue (`localStorage`).
- Submit validated resource suggestions and study inquiries via an accessible client-side form.

---

## 2. Mandatory Technology Restrictions

Only the following core web technologies are permitted:
- **HTML5** (semantic markup, zero inline scripts, zero inline CSS, zero inline event attributes such as `onclick`)
- **CSS3** (external `styles.css`, CSS custom properties, Flexbox, CSS Grid, responsive media queries)
- **Vanilla ES6+ JavaScript** (external `app.js`, strict mode, zero frameworks)

**Strictly Prohibited:** React, Next.js, Vue, Angular, Svelte, jQuery, Bootstrap, Tailwind CSS, Bulma, Sass/Less build pipelines, TypeScript compilers, or external npm runtime packages.

---

## 3. Repository Architecture

| File / Directory | Responsibility |
| --- | --- |
| `index.html` | Semantic HTML5 structure, landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<form>`, `<footer>`), accessible labels, and ARIA live regions. |
| `styles.css` | Complete CSS variable design system, typography scale, Flexbox/Grid layouts, interactive focus/hover/invalid states, reduced-motion media queries, and responsive breakpoints (`1440px`, `1024px`, `768px`, `390px`, `320px`). |
| `app.js` | Modular IIFE-scoped ES6+ application state, navigation/scroll spy, curated guide search/filtering, `fetch()` + `async/await` REST API integration, Personal Study Queue (`localStorage`), and custom JavaScript form validation (`event.preventDefault()`). |
| `assets/icons/` | Brand logo SVG icon (`studyhub-logo.svg`). |
| `assets/images/` | Editorial SVG illustration (`hero-study-workspace.svg`) and book cover fallback (`book-placeholder.svg`). |
| `DESIGN-SPECIFICATION.md` | Canva-to-Code visual design tokens, artboard widths, spacing rules, and component specifications. |
| `project-metadata.json` | Single source of truth for student names, student IDs, section number, contact email, and Canva/GitHub/live URLs. |
| `scripts/sync-metadata.py` | Zero-dependency Python 3 utility to synchronize `project-metadata.json` across headers, `index.html`, `README.md`, and `DESIGN-SPECIFICATION.md`, verify pending placeholders (`--check`), and package a clean submission ZIP (`--zip`). |
| `README.md` | Full project overview, installation/run instructions, API details, confirmed group metadata, submission links, and honest AI assistance disclosure. |
| `docs/` | Examiner compliance audit, testing report, 5-minute presentation script, and 40+ oral defense Q&A study guide. |

---

## 4. Coding Rules

1. **Documentation Headers & Central Metadata:** Preserve the PED 379 project header comment at the top of `index.html`, `styles.css`, `app.js`, and `scripts/sync-metadata.py`, and keep `<!-- METADATA:...:START/END -->` markers intact. Never invent real student names, IDs, or section numbers; update student/submission info exclusively via `project-metadata.json` and `python3 scripts/sync-metadata.py`.
2. **Readable & Modular Functions:** Keep functions focused on a single responsibility with descriptive names and shallow nesting.
3. **No Global Pollution:** Encapsulate all application state and handlers inside the IIFE in `app.js`.
4. **Zero Duplication:** Share DOM/state update helpers (`toggleHidden`, `syncQueueDependents`, `setApiUiState`) rather than duplicating logic.
5. **Safe DOM Manipulation:** Never pass untrusted API strings or form inputs into `innerHTML`. Always create elements with `document.createElement()` and assign text with `.textContent`.
6. **Event Binding:** Attach all handlers with `addEventListener()`. Never use inline HTML `on*` handlers.
7. **Accessibility First:** Preserve semantic tags, `aria-expanded`, `aria-pressed`, `aria-invalid`, `aria-live` status containers, and `:focus-visible` outlines.
8. **Preserve Working Features:** Never remove or break existing interactive functionality without updating tests and documentation.

---

## 5. REST API Rules

1. **Approved Public Endpoint Only:** Use `https://openlibrary.org/search.json` (zero API keys, CORS-enabled).
2. **Modern Async Flow:** Always use `fetch()` with `async/await` and `Promises`.
3. **Response & Error Handling:** Check `response.ok` before calling `response.json()`, wrap requests in `try/catch/finally`, and cancel stale/hanging requests with `AbortController`.
4. **All Five UI States Required:** Maintain explicit Loading, Success, Empty, Error, and Retry states, plus the transparent Error-Simulation demo trigger.
5. **Security & Honesty:** Never embed API keys, tokens, or secrets in frontend files. Never substitute hardcoded mock data for live API responses.

---

## 6. Design Rules

1. Follow `DESIGN-SPECIFICATION.md` tokens (`--color-primary`, `--color-surface`, `--radius-*`, `--shadow-*`) for all visual additions.
2. Maintain responsive layout integrity with zero horizontal overflow at `1440px`, `1024px`, `768px`, `390px`, and `320px`.
3. Maintain accessible WCAG AA contrast and `@media (prefers-reduced-motion: reduce)` compliance.

---

## 7. Testing Rules

Before finalizing any change:
1. Run syntax and static validation across `index.html`, `styles.css`, and `app.js`.
2. Verify zero console errors and zero uncaught Promise rejections.
3. Test all responsive viewports (`1440px`, `1024px`, `768px`, `390px`, `320px`), including mobile navigation toggle.
4. Test form validation for empty submission, invalid email, too-short inputs, missing checkbox, valid submission, and consecutive submissions.
5. Test live API search, empty-result handling, simulated error state, and Retry recovery.

---

## 8. Documentation Rules

1. Update `README.md`, `DESIGN-SPECIFICATION.md`, and `docs/` whenever architecture, endpoints, or features change.
2. Keep the AI assistance disclosure accurate, honest, and transparent.
3. Never fabricate test outputs, GitHub commits, Canva links, or student identities.
