# StudyHub — Oral Defense Speaker Notes (5-Minute Presentation)

**Course:** PED 379 — Web Programming (Midterm 2 Project)  
**Project:** StudyHub — Academic Resource Discovery & Personal Study Planner  
**Live Deployment:** https://studyhub-ped379.pages.dev/  
**Canva Design Reference:** https://canva.link/bljngs3vaw0ktv7  

---

## Speaker Rotation & Time Allocation (Total: 5:00)

Because all three team members collaborated as equal `Team Member` contributors in `project-metadata.json`, speaking duties are divided evenly by presentation section (~1 minute 40 seconds per speaker):

| Speaker | Student ID | Slides Covered | Time Window | Duration |
| :--- | :--- | :--- | :--- | :--- |
| **Meiirzhan Kuantay** | `240116027` | Slides 1–3 | `0:00 – 1:40` | ~1m 40s |
| **Aidar Aubenov** | `240116033` | Slides 4–6 | `1:40 – 3:20` | ~1m 40s |
| **Miras Kadyrkhan** | `240116074` | Slides 7–8 | `3:20 – 5:00` | ~1m 40s |

---

## Slide 1 — Title (`0:00 – 0:25` | 25s)

**Speaker:** Meiirzhan Kuantay  
**On screen:** StudyHub title, course badge (`PED 379 — Web Programming • Midterm 2`), team roster with IDs, and live desktop screenshot.

> "Good morning, everyone. Today our team — Meiirzhan Kuantay, Aidar Aubenov, and Miras Kadyrkhan — is presenting **StudyHub**, our Midterm 2 project for PED 379 Web Programming.
>
> StudyHub is a responsive academic resource discovery web application built strictly with semantic **HTML5, CSS3, and Vanilla JavaScript**. It is deployed live on Cloudflare Pages, as shown in this desktop screenshot."

**Delivery cue:** Make brief eye contact with the instructor as you introduce your two teammates by name before advancing to Slide 2.

---

## Slide 2 — Problem & Solution (`0:25 – 1:00` | 35s)

**Speaker:** Meiirzhan Kuantay  
**On screen:** Three-column layout comparing **The Problem**, **Our Solution**, and **Target Users**.

> "Students often lose focus because learning materials are scattered across messy browser bookmarks, heavy university portals, and disconnected note apps. Many reference sites also feel cluttered or require user accounts before searching basic textbooks.
>
> StudyHub solves this in one calm, zero-login workspace. First, students can browse **9 curated sample study guides** with instant category and keyword filtering. Second, they can search **real published textbooks** via the public Open Library REST API. Third, they can save any guide or book into a personal **Study Queue** that stays saved in their browser.
>
> The platform is designed for three main user groups: university students preparing for exams, school students looking for clear foundational guides, and independent learners building structured reading lists."

---

## Slide 3 — Main Features (`1:00 – 1:40` | 40s)

**Speaker:** Meiirzhan Kuantay  
**On screen:** Three real screenshots from `https://studyhub-ped379.pages.dev/` showing Curated Guides + Discover by Book, Study Queue, and the Validated Suggestion Form.

> "All five core features are implemented and working on the live site, as shown in these real screenshots.
>
> On the left is our discovery area: students can filter curated study guides by discipline or trigger **'Find Related Books'**, which automatically populates the Open Library book search next to it. Each book displays cover art with a clean fallback image, author names, first publication year, and subject tags.
>
> In the middle is the **Personal Study Queue**. Users can save both guides and live API books, check items off as completed, watch the progress bar update automatically, and filter between *All*, *To Study*, and *Completed*. Everything persists locally via `localStorage`.
>
> On the right is our **6-field Resource Suggestion Form** with custom JavaScript validation and a clear notice explaining that validation happens locally as a frontend preview. Next, Aidar will explain the technologies behind these features."

**Handoff cue:** Pause briefly for Aidar Aubenov to step forward (`1:40`).

---

## Slide 4 — Technologies Used (`1:40 – 2:15` | 35s)

**Speaker:** Aidar Aubenov  
**On screen:** Six structured cards detailing HTML5, CSS3, Vanilla ES6+ JS, Open Library API, Fetch/JSON/`async/await`, and `localStorage`.

> "Thank you, Meiirzhan. Following the course guidelines, StudyHub uses **zero external UI frameworks or libraries** — no React, Bootstrap, Tailwind, or jQuery.
>
> **HTML5** provides semantic structure with `<header>`, `<nav>`, `<main>`, `<section>`, and `<article>`, plus accessible `<label for>` bindings and `aria-live` status updates. **CSS3** drives the visual theme through centralized `:root` variables, Flexbox, CSS Grid, fluid `clamp()` typography, and five responsive media queries.
>
> **Vanilla ES6+ JavaScript** runs inside an IIFE with `'use strict'` to avoid global conflicts, creating DOM elements safely with `document.createElement()` and `.textContent` rather than `innerHTML` to prevent XSS. Finally, we use **`fetch()` with `async/await` and JSON** to connect to Open Library without API keys, and **`localStorage`** under the key `studyhub_queue_v1` to persist the Study Queue."

---

## Slide 5 — How It Works: API Data Flow & UI States (`2:15 – 2:55` | 40s)

**Speaker:** Aidar Aubenov  
**On screen:** Six-step request flow diagram (`User Action` -> `DOM Update`) plus four cards for `Loading`, `Success`, `Empty`, and `Error & Retry`.

> "Here is how our live API workflow operates inside `fetchData()` in `app.js`.
>
> When the user submits the book search form or clicks a quick topic chip, JavaScript calls `event.preventDefault()` so the page never reloads, validates the query, and cancels any older request using `AbortController` to avoid race conditions. It then sends an asynchronous GET request to `openlibrary.org/search.json` with a `fields` parameter for lighter payloads and a 12-second timeout.
>
> Before awaiting the response, `setApiUiState()` switches to the **Loading** state, showing a spinner and skeleton cards while disabling duplicate submissions. If `response.ok` is true and books return, the **Success** card grid renders safely with `.textContent`. If zero matches return, the **Empty** state offers a quick reset button. And if a network failure occurs — or when clicking **'Simulate Error'** during testing — the `catch` block shows a user-friendly **Error** banner with a working **'Retry Request'** button."

---

## Slide 6 — Design & Responsiveness (`2:55 – 3:30` | 35s)

**Speaker:** Aidar Aubenov  
**On screen:** Real Desktop (`1440px`) and Mobile (`390px`) screenshots side by side alongside palette tokens and responsive breakpoints.

> "Visually, StudyHub implements our Canva design system directly in `styles.css`. We used a warm cream canvas (`#F7F4EE`), deep forest green (`#30423B`), sage green (`#CDD4C4`), and terracotta (`#E18267`), paired with editorial serif headings (`Lora`) and clean sans-serif controls (`DM Sans`).
>
> Rather than shrinking the desktop layout on smaller screens, each breakpoint adapts the structure intentionally. At `1440px`, students see the sunlit study desk hero, floating search dock, and side-by-side guide and book panels. At `1024px` and `768px`, grids collapse cleanly into two columns and then one column. Below `768px` — including `390px` and `320px` phones — the hero hides the decorative background photo to prioritize fast typography, action buttons stack full-width, top links move into a hamburger drawer, and a sticky three-tab bottom bar provides fast access to **Home**, **My queue** with its live counter, and **Books**.
>
> Now Miras will present our testing results and conclusions."

**Handoff cue:** Turn toward Miras Kadyrkhan (`3:30`).

---

## Slide 7 — Testing & Results (`3:30 – 4:15` | 45s)

**Speaker:** Miras Kadyrkhan  
**On screen:** Three columns summarizing Static & Security Checks, Live Chromium Browser Tests, and Honest Test Boundaries / Pending Items.

> "Thank you, Aidar. We verified StudyHub across both static code audits and live browser runs on our local preview and Cloudflare Pages deployment.
>
> On the code quality side, `node --check app.js` exited cleanly, HTML label associations and CSS brace structure validated cleanly, and static checks confirmed zero `innerHTML` usage and zero banned frameworks.
>
> In live Chromium testing at `studyhub-ped379.pages.dev`, we recorded zero console errors, verified `200 OK` results for `'data structures'` (`8,229` matches), `0 Matches` for non-existent queries, error recovery with **Simulate Error** followed by **Retry Request**, category filtering (`9 -> 2 -> 1 -> 9`), `localStorage` queue persistence across page reloads, all six form validation rules, and zero horizontal overflow at `1440`, `1024`, `768`, `390`, and `320` pixels.
>
> To stay transparent about test scope: automated browser checks ran in Chromium viewports only, so physical Safari iOS, Firefox, and live NVDA/VoiceOver audio playback remain unautomated. Also, course section number, final GitHub link, and individual team commits are finalized manually."

---

## Slide 8 — Conclusion (`4:15 – 5:00` | 45s)

**Speaker:** Miras Kadyrkhan  
**On screen:** Three summary columns (**What We Implemented**, **What We Learned**, **Future Improvements**) and the dark forest closing banner with team names and live URL.

> "To conclude, StudyHub delivers a complete, standards-compliant educational web application built purely with HTML5, CSS3, and Vanilla JavaScript and hosted live on Cloudflare Pages.
>
> Through this project, our team learned how to translate a structured Canva design system into reusable CSS tokens, manage asynchronous Open Library requests safely with `AbortController` and `try/catch/finally`, protect dynamic rendering against XSS using `.textContent`, and validate multi-field forms cleanly without relying on browser defaults.
>
> As next steps beyond Midterm 2, we could connect the suggestion form to a lightweight Serverless Worker backend, add optional account sync so Study Queue progress transfers across devices, and run physical Safari and screen-reader audio passes.
>
> Thank you very much for listening. We are ready for your questions and a live walkthrough if needed."

---

## Quick Timing Check & Live Demo Backup

- If running ahead (`< 4:30`): Offer during Slide 8 to switch briefly to `https://studyhub-ped379.pages.dev/` and click **Simulate Error -> Retry Request** or toggle an item in **Study Queue** + reload (`F5`).
- If running behind (`> 4:45`): Keep Slide 7 focused on key Chromium numbers (`0` console errors, `4` API states, `0` horizontal overflow) and deliver Slide 8's first and last bullet points per column cleanly.
