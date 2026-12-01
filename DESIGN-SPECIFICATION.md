# StudyHub — Canva-to-Code Design Specification

> **Canva Design Link:** <!-- METADATA:CANVA_LINK:START -->https://canva.link/bljngs3vaw0ktv7<!-- METADATA:CANVA_LINK:END -->  
> **Team Members:** <!-- METADATA:TEAM_LINE:START -->Meiirzhan Kuantay (240116027), Aidar Aubenov (240116033), Miras Kadyrkhan (240116074)<!-- METADATA:TEAM_LINE:END -->  
> **Design Status:** Visual system and CSS tokens translated directly from the inspected 2-slide Canva presentation (**Desktop Mockup** + **Mobile Responsive Mockup `390px`**) and verified 1:1 against `styles.css` and `index.html`.

---

## 1. Artboard Dimensions & Grid System

| Breakpoint Target | Reference Frame | Container Max-Width | Grid Structure | Gutter | Horizontal Padding |
| --- | --- | --- | --- | --- | --- |
| **Desktop** | `1440px` Canva Slide 1 | `1360px` | 2-column Discovery Showcase (`1.42fr 1fr`) + 3-up cards | `20px` / `12px` | `24px` |
| **Laptop** | `1024px` | Fluid (`100%`) | 1-column Discovery stack + 2-up guides / 3-up books | `20px` | `24px` |
| **Tablet** | `768px` | Fluid (`100%`) | Mobile header/bottom nav activates; 1-up guides / 2-up books | `16px` | `16px` |
| **Mobile** | `390px` Canva Slide 2 | Fluid (`100%`) | 1-up guides / 2-up books + sticky bottom tab bar | `12px` | `16px` |
| **Small Mobile** | `320px` | Fluid (`100%`) | 1-up guides / 1-up books + sticky bottom tab bar | `12px` | `16px` |

---

## 2. Color Palette (Extracted from Canva Visual Reference)

| Role | CSS Variable | Hex Value | Visual Usage |
| --- | --- | --- | --- |
| **Primary Brand** | `--color-primary` | `#30423B` | Deep botanical forest green — primary CTA (`Explore resources`), active filter pill (`All`), dark guide cover tiles, dark footer, mobile active badge |
| **Primary Hover** | `--color-primary-hover` | `#22302A` | Darker forest hover state |
| **Primary Soft Tint** | `--color-primary-soft` | `#EBF0EC` | Soft sage-tinted category pills and saved button fill |
| **Secondary Accent** | `--color-secondary` | `#CDD4C4` | Muted sage green — secondary CTA (`Build your study queue`), sage guide cover tiles |
| **Secondary Hover** | `--color-secondary-hover` | `#BDC6B3` | Hover state on sage controls |
| **Tertiary / Coral Accent** | `--color-accent` | `#E18267` | Warm terracotta coral — `Live API` quick pill, `View all` links, read-time duration labels (`35 min read`), terracotta guide tiles |
| **Page Background** | `--color-background` | `#F7F4EE` | Warm alabaster cream canvas |
| **Card Surface** | `--color-surface` | `#FFFFFF` | Header, floating search dock, `Curated learning guides` & `Discover by book` panels, form card |
| **Subtle Surface** | `--color-surface-subtle` | `#EFECE4` | Warm oat filter pills, subtle alternating section band (`#features`) |
| **Primary Text** | `--color-text` | `#232A26` | Deep charcoal display headlines, headings, primary copy |
| **Muted Text** | `--color-muted` | `#5C625D` | Warm olive-charcoal subtitles, card summaries, metadata |
| **Border Default** | `--color-border` | `#E5E0D6` | Soft sand 1px card & section dividers |
| **Border Strong** | `--color-border-strong` | `#D3CCC0` | Input outlines and card hover borders |
| **Error / Danger** | `--color-danger` | `#B4412D` | Accessible terracotta-crimson validation & API error states |
| **Success** | `--color-success` | `#2F5D46` | Forest emerald confirmation & `200 OK` status badges |

---

## 3. Typography Specification

- **Editorial Serif Display Stack (`--font-serif`):** `"Lora", "Iowan Old Style", "Palatino Linotype", Georgia, "Times New Roman", serif` — used at **regular weight (`400`)** for the Hero headline (`"Make every study session count."`) and major section headings (`#features`, `#study-queue`, `#contact`).
- **UI Sans Stack (`--font-sans`):** `"DM Sans", "Avenir Next", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` — used for the `StudyHub` wordmark, navigation links, buttons, search bar, panel headings (`Curated learning guides`, `Discover by book`), and cards.
- **Monospace Stack (`--font-mono`):** `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — used for the API endpoint preview and message character counter.

| Scale Token | CSS Expression | Desktop (`1440px`) | Mobile (`390px`) | Weight | Line Height |
| --- | --- | --- | --- | --- | --- |
| `--text-hero` | `clamp(2.125rem, 4vw, 3.35rem)` | `53.6px` | `32px` | `400` (Serif) | `1.08` (`1.12` mobile) |
| `--text-h2` | `clamp(1.45rem, 2.3vw, 2rem)` | `32px` | `24px` | `400` (Serif) / `700` (Panel Sans) | `1.18` / `1.28` |
| `--text-h3` | `1.0625rem` | `17px` | `17px` | `600`–`700` | `1.32` |
| `--text-lead` | `clamp(0.975rem, 1.3vw, 1.125rem)` | `18px` | `15px` | `400` | `1.55` |
| `--text-body` | `0.96875rem` | `15.5px` | `15.5px` | `400` | `1.6` |
| `--text-sm` | `0.84375rem` | `13.5px` | `13.5px` | `500`–`600` | `1.5` |
| `--text-xs` | `0.75rem` | `12px` | `12px` | `600` | `1.4` |

---

## 4. Component Mapping (Canva Slide 1 & Slide 2 → Implemented Code)

1. **Header (`#site-header`):** Minimal `#FFFFFF` sticky bar (`68px` desktop, `58px` mobile) with crisp sans-serif `StudyHub` wordmark left; right-aligned text links (`Overview`, `Explore`, `Books`, `Study Queue`, `About`, `Suggest`) on desktop with bottom underline active state; borderless 3-line hamburger toggle on `<= 768px`.
2. **Hero (`#overview`):** Full-width warm sunlit study desk scene (`assets/images/hero-desk-canva.jpg`) with left cream readability scrim (`hero-scrim`), Serif H1 `"Make every study session count."`, subtitle, `#30423B` + `#CDD4C4` rounded (`8px`) CTAs (`Explore resources` & `Build your study queue`), and compact KPI line (`9 Guides`, `Live JSON Connected`, `0 Saved`). On `<= 768px`, hides desk image to sit purely on `#F7F4EE` cream with full-width stacked buttons, matching Canva Slide 2.
3. **Floating Search & Category Filter Dock (`.search-dock`):** Elevated `#FFFFFF` rounded bar (`14px` radius, `--shadow-lg`) overlapping the Hero seam by `-36px` on desktop, containing the search input (`"Search topics, subjects and resources"`), `All` active `#30423B` pill, discipline filter pills (`#EFECE4`), and terracotta `Live API` pill (`#E18267`). On mobile, unfolds cleanly under the Hero buttons with the `"Browse by category"` label above the pill row.
4. **2-Column Discovery Workspace (`.discovery-grid`):**
   - **Left (`#resources` — `Curated learning guides`):** 3-column desktop / 1-column mobile cards featuring `60px × 74px` colored cover tiles (`tone-forest`, `tone-sage`, `tone-terracotta`), uppercase format tag, title, 3-line summary, terracotta read-time label, `"Add to Study Queue"` / `"Find Related Books"` buttons, and functional `"View all"` reset button.
   - **Right (`#api-explorer` — `Discover by book`):** Live Open Library search controls, quick-topic chips, `Simulate Error` trigger, single-line telemetry bar, Loading/Empty/Error/Retry states, functional `"View all (12)"` trigger, and 3-column desktop / 2-column mobile book shelf cards.
5. **Study Queue (`#study-queue`), About (`#features`), Suggestion Form (`#contact`), & Deep Forest Footer (`.site-footer`):** Unified in `#F7F4EE` cream, `#FFFFFF` cards, `#30423B` dark botanical footer, and a `62px` sticky 3-tab mobile bottom navigation bar (`Home`, `My queue`, `Books`) visible at `<= 768px`.
