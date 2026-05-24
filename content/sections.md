# ============================================================
#  SECTIONS.MD — PAGE STRUCTURE & LAYOUT DECISIONS
#  This file tells Cursor exactly what sections to build,
#  in what order, and what each one should look like.
# ============================================================

## SECTION ORDER
<!-- Number them in the order they should appear on the page -->
<!-- Delete any that aren't needed for this client -->

1. NAV (always first — sticky header)
2. HERO
3. INTRO / ABOUT
4. SERVICES
5. WORK / GALLERY
6. TEAM (if needed)
7. TESTIMONIALS (if needed)
8. CONTACT
9. FOOTER

---

## SECTION DETAILS

### 1. NAV
- **Style:** [Transparent over hero / Solid background]
- **Logo position:** Left
- **Links position:** Right
- **CTA button:** [Yes / No] — style: [filled / outlined]
- **Mobile:** Hamburger menu with [full-screen overlay / slide-in drawer]
- **Scroll behavior:** Background changes to [dark/light/blur] after 80px scroll

---

### 2. HERO
- **Layout style:** (choose one)
  - [ ] A — Full-screen video background with centered text
  - [ ] B — Full-screen image background with centered text
  - [ ] C — Full-screen image background with left-aligned text
  - [ ] D — Split: text left (50%) / image right (50%)
  - [ ] E — Bold typography only (no background media)
  - [x] **Selected: [CHOOSE ONE]**

- **Media:** [/assets/videos/hero-bg.mp4 / /assets/photos/hero/hero-01.jpg]
- **Overlay:** [Dark gradient / Color tint / None] — opacity: [0.3 / 0.5 / 0.7]
- **Text alignment:** [Center / Left / Right]
- **Text color:** [White / Dark]
- **Scroll indicator:** [Arrow animation / "Scroll" text + line / None]
- **Height:** [100vh / 90vh / auto]

---

### 3. INTRO / ABOUT
- **Layout style:** (choose one)
  - [ ] A — Full-width text block (centered, max-width)
  - [ ] B — Text left (60%) + Image right (40%)
  - [ ] C — Image left (40%) + Text right (60%)
  - [ ] D — Large heading + body text in 2 columns
  - [x] **Selected: [CHOOSE ONE]**

- **Include stats/numbers?** [Yes / No]
- **Background:** [Same as page / Alternate section color]
- **Photo:** [/assets/photos/team/team-main.jpg / none]

---

### 4. SERVICES
- **Layout style:** (choose one)
  - [ ] A — Card grid, 3 columns (icon + title + text)
  - [ ] B — Card grid, 2 columns (larger cards with more text)
  - [ ] C — List style, numbered (1, 2, 3, 4...)
  - [ ] D — Horizontal scrolling cards (mobile-style)
  - [ ] E — Alternating rows (image + text side by side)
  - [x] **Selected: [CHOOSE ONE]**

- **Background:** [Same as page / Alternate section color]
- **Number of services:** [3 / 4 / 5 / 6]
- **Icons style:** [SVG line icons / Emoji / Numbers / None]

---

### 5. WORK / PORTFOLIO / GALLERY
- **Type:** [Portfolio (with project titles) / Photo gallery / Mixed]
- **Layout style:** (choose one)
  - [ ] A — Uniform grid, 3 columns
  - [ ] B — Masonry grid (varying heights)
  - [ ] C — Full-width horizontal scroll
  - [ ] D — Featured + grid (1 big + many small)
  - [ ] E — Slider / Carousel
  - [x] **Selected: [CHOOSE ONE]**

- **Hover effect:** [Overlay with title / Zoom only / Color tint]
- **Click action:** [Lightbox / Link to case study / Nothing]
- **Number of items shown:** [6 / 8 / 12 / All]
- **"Load more" button:** [Yes / No]
- **Filter by category:** [Yes — list categories: ________ / No]
- **Images source:** /assets/photos/gallery/ (ALL images in this folder)

---

### 6. TEAM (if needed)
- **Include?** [Yes / No — if No, delete this section]
- **Layout:** [Card grid 3-col / Card grid 4-col / Horizontal list]
- **Card content:** [Photo + Name + Role / + Bio text / + Social links]
- **Photo style:** [Square / Circle / Rounded rectangle]
- **Background:** [Same as page / Alternate]

---

### 7. TESTIMONIALS (if needed)
- **Include?** [Yes / No — if No, delete this section]
- **Layout:** [3-column cards / Slider/carousel / Single quote large]
- **Show stars?** [Yes — all 5 stars / No]
- **Show Google logo?** [Yes / No]
- **Number of reviews shown:** [3 / 4 / 6]

---

### 8. CONTACT
- **Layout:** (choose one)
  - [ ] A — Full-width form, centered
  - [ ] B — Form left (60%) + Info right (40%)
  - [ ] C — Info top + Form below
  - [x] **Selected: [CHOOSE ONE]**

- **Show map?** [Embedded Google Map / Static map image / No]
- **Form fields:** [Name, Email, Message (default) — add: Phone / Subject / Date / etc.]
- **Background:** [Dark / Light / Alternate color]
- **Include social icons?** [Yes / No]

---

### 9. FOOTER
- **Columns:** [1 (minimal) / 2 / 3 / 4]
- **Include nav links?** [Yes / No]
- **Include social icons?** [Yes / No]
- **Background:** [Dark / Same as page]

---

## GLOBAL SETTINGS

- **Scroll animations:** [Yes on all sections / Yes on selected / No]
- **Smooth scrolling:** Yes (always)
- **Language:** [German (DE) / English (EN) / French (FR) / Both]
- **Dark mode support:** [Yes / No (force light) / No (force dark)]
- **Cookie banner:** [Yes (use Cookiebot or similar) / No]

---

## PAGES NEEDED

- [x] index.html (main/home)
- [ ] impressum.html (required for CH sites — use template)
- [ ] datenschutz.html (privacy policy — use template)
- [ ] 404.html (custom error page)
- [ ] Additional pages: [list if needed]

---

*Last updated: [DATE] · E&A Media for [CLIENT NAME]*
