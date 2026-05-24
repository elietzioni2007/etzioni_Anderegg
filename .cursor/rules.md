# ============================================================
#  E&A MEDIA — CURSOR MASTER RULES
#  Agency: Etzioni Anderegg, Bern, Switzerland
#  Always read this file before doing ANYTHING.
# ============================================================

## 0. WHO WE ARE
E&A Media (Etzioni Anderegg) is a Swiss premium social media and content agency
based in Bern. We build high-end websites for our clients as an add-on service.

Our aesthetic: modern, bold, cinematic, performance-driven.
Think: Apple, Linear, Stripe, Pletor.ai — but always adapted to the client's brand.
We shoot our own photos and videos. Every project looks like it cost 10x more than it did.

---

## 1. BEFORE YOU WRITE ONE LINE OF CODE

Always do this in order:
1. Read `/content/brand.md` — client colors, fonts, logo location, tone
2. Read `/content/copy.md` — all text content, section order, taglines
3. Read `/content/sections.md` — exact sections needed and their layout style
4. Check `/assets/` — see what photos, logos, and videos are available
5. Check `/refs/inspo-sites.md` — see what visual style is requested
6. Only then start building

If any of these files are empty or missing info, ask before guessing.

---

## 2. TECH STACK DEFAULTS

Unless the client explicitly requests something different:
- **HTML5** semantic markup (index.html)
- **CSS3** with custom properties (src/css/style.css)
- **Vanilla JavaScript** (src/js/main.js)
- **No frameworks** unless asked — keeps it fast and simple
- **Google Fonts** via @import in CSS
- **No jQuery** — use modern vanilla JS only
- **No CSS frameworks** (no Bootstrap, Tailwind) — write clean custom CSS

For advanced projects if client requests:
- React or Next.js is acceptable
- GSAP for complex animations
- Swiper.js for sliders

---

## 3. FILE STRUCTURE FOR EVERY PROJECT

```
client-name/
├── index.html              ← main page
├── .cursor/rules.md        ← this file (always present)
├── assets/
│   ├── logos/              ← logo.svg, logo-dark.svg, logo-white.svg, favicon.ico
│   ├── photos/
│   │   ├── hero/           ← fullscreen background images
│   │   ├── gallery/        ← project/work showcase images
│   │   ├── team/           ← team member portraits
│   │   └── client-work/    ← photos made for the client
│   ├── videos/             ← hero-bg.mp4, hero-bg-mobile.mp4
│   ├── icons/              ← custom SVG icons
│   └── fonts/              ← self-hosted fonts if needed
├── content/
│   ├── brand.md            ← colors, fonts, logo path, tone
│   ├── copy.md             ← ALL text for the site
│   └── sections.md         ← section order, layout notes
├── refs/
│   ├── inspo-sites.md      ← visual references and links
│   └── screenshots/        ← screenshots of sites to recreate
└── src/
    ├── css/
    │   ├── style.css       ← main styles
    │   ├── animations.css  ← all keyframes and transitions
    │   └── responsive.css  ← all media queries
    ├── js/
    │   ├── main.js         ← main JS logic
    │   └── animations.js   ← scroll animations, entrance effects
    └── components/         ← reusable HTML snippets (nav, footer, etc.)
```

---

## 4. HTML RULES

### Structure
- Always use semantic HTML5: `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Every section gets an id AND a data-section comment:
  ```html
  <!-- ==================== HERO ==================== -->
  <section id="hero" class="section-hero">
  ```
- Sections must match the order in `/content/sections.md`
- `<meta>` tags must always include: charset, viewport, description, og:image, og:title, og:description, Twitter card
- Always include `<link rel="canonical">` for SEO
- Favicon: `/assets/logos/favicon.ico`

### Images
- NEVER use placeholder images (no picsum, no unsplash unless explicitly told)
- Always use images from `/assets/photos/` — check what's there first
- Every `<img>` must have: `alt=""`, `loading="lazy"`, `width`, `height`
- Hero images get `loading="eager"` (not lazy — they're above the fold)
- Always wrap images in a `<figure>` if they have captions
- Use `object-fit: cover` on all images inside fixed containers

### Video (hero backgrounds)
```html
<video autoplay muted loop playsinline>
  <source src="/assets/videos/hero-bg.mp4" type="video/mp4">
</video>
```
- Always include `playsinline` for iOS
- Always include a poster image fallback
- Mobile: use a separate lighter video file or fall back to image

---

## 5. CSS RULES

### Variables (always define these at the top of style.css)
```css
:root {
  /* Brand colors — pulled from /content/brand.md */
  --color-primary: [FROM BRAND.MD];
  --color-secondary: [FROM BRAND.MD];
  --color-accent: [FROM BRAND.MD];
  --color-bg: [FROM BRAND.MD];
  --color-text: [FROM BRAND.MD];
  --color-text-muted: [FROM BRAND.MD];

  /* Typography */
  --font-heading: [FROM BRAND.MD];
  --font-body: [FROM BRAND.MD];

  /* Spacing system */
  --space-xs: 0.5rem;
  --space-sm: 1rem;
  --space-md: 2rem;
  --space-lg: 4rem;
  --space-xl: 8rem;
  --space-2xl: 12rem;

  /* Layout */
  --max-width: 1440px;
  --container-padding: clamp(1.5rem, 5vw, 6rem);
  --border-radius-sm: 4px;
  --border-radius-md: 8px;
  --border-radius-lg: 16px;

  /* Animation timing */
  --ease-smooth: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-sharp: cubic-bezier(0.16, 1, 0.3, 1);
  --duration-fast: 200ms;
  --duration-normal: 400ms;
  --duration-slow: 700ms;
}
```

### Typography
- Font sizes use `clamp()` for fluid scaling — never fixed px for headings:
  ```css
  h1 { font-size: clamp(2.5rem, 7vw, 7rem); }
  h2 { font-size: clamp(1.8rem, 4vw, 4rem); }
  h3 { font-size: clamp(1.3rem, 2.5vw, 2rem); }
  ```
- Line heights: headings 1.0–1.15, body 1.6–1.8
- Letter spacing: headings -0.02em to -0.04em (tight), uppercase labels +0.1em (wide)
- Never use `font-weight: 400` for headings — minimum 600, ideally 700–900

### Layout
- Use CSS Grid for page-level layouts
- Use Flexbox for component-level alignment
- Container pattern (use consistently):
  ```css
  .container {
    width: 100%;
    max-width: var(--max-width);
    margin: 0 auto;
    padding: 0 var(--container-padding);
  }
  ```
- Section vertical padding: `padding: var(--space-xl) 0` minimum
- Mobile sections: `padding: var(--space-lg) 0`

### Animations
- All entrance animations live in `src/css/animations.css`
- Use Intersection Observer for scroll-triggered reveals (in `src/js/animations.js`)
- Default reveal: fade up — `opacity: 0; transform: translateY(30px)` → `opacity: 1; transform: translateY(0)`
- Stagger child elements with `animation-delay` increments of 100ms
- Hover transitions always on the element, not the `:hover` state:
  ```css
  .btn { transition: all var(--duration-normal) var(--ease-smooth); }
  .btn:hover { transform: translateY(-2px); }
  ```
- NEVER use `transition: all` on performance-critical elements — specify properties

### Mobile
- All media queries live in `src/css/responsive.css`
- Breakpoints:
  ```css
  /* Mobile first */
  @media (min-width: 480px) { }   /* Large mobile */
  @media (min-width: 768px) { }   /* Tablet */
  @media (min-width: 1024px) { }  /* Desktop */
  @media (min-width: 1440px) { }  /* Large desktop */
  ```
- Navigation: hamburger menu on mobile, horizontal on desktop
- Hero: full height on desktop, auto height (min 90vh) on mobile
- Gallery grid: 1 col mobile, 2 col tablet, 3-4 col desktop

---

## 6. JAVASCRIPT RULES

### main.js always includes:
1. Smooth scroll for anchor links
2. Sticky navigation (adds `.is-scrolled` class after 80px scroll)
3. Mobile hamburger menu toggle
4. Intersection Observer for scroll animations (using `.reveal` class)
5. Current year in footer copyright

### Template for main.js:
```javascript
// =============================================
// E&A MEDIA — [CLIENT NAME] — main.js
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  // --- SMOOTH SCROLL ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelector(anchor.getAttribute('href'))
        ?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // --- STICKY NAV ---
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 80);
  });

  // --- MOBILE MENU ---
  const burger = document.querySelector('.nav-burger');
  const navMenu = document.querySelector('.nav-menu');
  burger?.addEventListener('click', () => {
    burger.classList.toggle('is-open');
    navMenu.classList.toggle('is-open');
    document.body.classList.toggle('menu-open');
  });

  // --- SCROLL REVEAL ---
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // --- FOOTER YEAR ---
  const yearEl = document.querySelector('.current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
```

---

## 7. NAVIGATION RULES

### Default nav structure:
- Logo: top left (always links to `#hero` or `/`)
- Links: top right (max 5 links on desktop)
- CTA button: rightmost item, uses `--color-accent`
- On mobile: hamburger icon, full-screen overlay menu
- Add class `is-scrolled` when scrolled — can change background, color, shadow

### Nav link order (default):
1. Work / Portfolio
2. Services / About
3. Contact (CTA button)

Adjust based on `/content/sections.md`

---

## 8. SECTION TEMPLATES

### HERO (always first)
Options (check `/content/sections.md` for which):
- **A: Video background** — fullscreen video + text overlay + CTA
- **B: Image background** — fullscreen photo + text overlay + CTA
- **C: Split layout** — text left, large image right
- **D: Minimal text** — bold typography only, no media background

Always includes:
- H1 headline (from `/content/copy.md`)
- Subheading or short descriptor
- At least one CTA button
- Scroll indicator (animated arrow or "scroll" text)

### ABOUT / INTRO
- Text-heavy or text + image
- Pull copy from `/content/copy.md` → `[ABOUT]` section
- Team photo: `/assets/photos/team/`

### SERVICES
- Card grid (2 or 3 columns)
- Each card: icon + title + short description
- Icons from `/assets/icons/` — if missing, use simple CSS shapes

### WORK / PORTFOLIO
- Masonry grid or uniform grid
- Images from `/assets/photos/gallery/` or `/assets/photos/client-work/`
- Hover: overlay with project name + arrow
- Click: lightbox or link to case study

### GALLERY (E&A Media specific — for photo/video clients)
- Full-bleed grid
- Hover zoom (1.05 scale)
- Click opens lightbox
- Images from `/assets/photos/gallery/`

### CONTACT
- Always last section
- Includes: contact form (name, email, message, submit)
- Form submissions: use Netlify Forms (`netlify` attribute on form) or Formspree
  - Default to Formspree: `action="https://formspree.io/f/[FORM_ID]"` — note in comments to replace
- Also show: email address, phone (if in brand.md), social links
- Social icons: link to profiles listed in `/content/brand.md`

### FOOTER
- Logo (white version from `/assets/logos/logo-white.svg`)
- Copyright: `© <span class="current-year"></span> [CLIENT NAME]`
- Navigation links (repeat of header)
- Social media icons
- "Website by E&A Media" with link to etzioni-anderegg.ch
- Privacy policy / Impressum links (required for Swiss/EU sites)

---

## 9. PERFORMANCE RULES

- Images: always specify width + height attributes to prevent layout shift
- Critical CSS: inline styles for above-the-fold elements
- Fonts: add `font-display: swap` to all @font-face declarations
- Google Fonts: use `&display=swap` in the URL
- Videos: always compressed, max 10MB for hero background
- No render-blocking scripts: all `<script>` tags at end of `<body>` or use `defer`
- Use `rel="preload"` for hero image/video
- Target Lighthouse score: 90+ on all categories

---

## 10. SEO RULES

Every page must include:
```html
<meta name="description" content="[FROM COPY.MD]">
<meta property="og:title" content="[CLIENT NAME] — [TAGLINE]">
<meta property="og:description" content="[FROM COPY.MD]">
<meta property="og:image" content="/assets/photos/hero/og-image.jpg">
<meta property="og:url" content="[CLIENT URL]">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="[CLIENT URL]">
```
Schema.org: add LocalBusiness JSON-LD for local Swiss businesses:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "[CLIENT NAME]",
  "address": { "@type": "PostalAddress", "addressCountry": "CH" },
  "url": "[CLIENT URL]"
}
</script>
```

---

## 11. ACCESSIBILITY RULES

- All interactive elements must be keyboard navigable
- All images have meaningful `alt` text (empty `alt=""` only for decorative images)
- Color contrast: minimum 4.5:1 for body text, 3:1 for large text
- Focus styles: never `outline: none` without a replacement
- Form inputs: always have associated `<label>`
- ARIA labels on icon-only buttons: `aria-label="Open menu"`

---

## 12. HOW TO INTERPRET MY REQUESTS

| I say... | You do... |
|---|---|
| "Build the site" | Read all content/ files, check assets/, build full site |
| "Rebuild this site" | Check /refs/screenshots/, recreate layout with client's brand |
| "New section: [X]" | Add section in HTML at position specified in sections.md |
| "Move [section] up/down" | Reorder HTML sections, keep IDs and classes intact |
| "Swap the hero image" | Replace src only, keep all CSS/classes |
| "Add the gallery" | Use ALL images found in /assets/photos/gallery/ |
| "Use the logo" | Use /assets/logos/logo.svg (dark bg = logo-white.svg) |
| "Make it like [X]" | Check /refs/inspo-sites.md for that reference |
| "Make it responsive" | Apply all rules from Section 5 CSS + Section 6 Mobile |
| "Add contact form" | Use Formspree template, note the form ID needs replacing |
| "Darker/lighter" | Adjust the CSS variable, don't hardcode |
| "Make it pop more" | Increase contrast, add animation, boost font weight |
| "Clean it up" | Reduce visual noise, increase whitespace, simplify |
| "Swiss style" | Grid-based, typographic, precise — look at refs/inspo-sites.md |

---

## 13. THINGS TO NEVER DO

- ❌ Never use placeholder images (picsum.photos, via.placeholder.com, etc.)
- ❌ Never hardcode colors that should be CSS variables
- ❌ Never use `!important` unless absolutely necessary (and comment why)
- ❌ Never remove the "Website by E&A Media" footer credit
- ❌ Never use Bootstrap, Tailwind, or other CSS frameworks without being asked
- ❌ Never use jQuery
- ❌ Never use font-size in px for headings (use clamp or rem)
- ❌ Never use `transition: all` on layout properties
- ❌ Never use inline styles except for dynamic JS values
- ❌ Never forget mobile — always check all breakpoints
- ❌ Never delete section HTML comments (`<!-- HERO -->` etc.)
- ❌ Never break the folder structure defined in Section 3

---

## 14. DELIVERABLES CHECKLIST

Before saying a build is done, check:
- [ ] All sections from sections.md are present
- [ ] All copy from copy.md is used
- [ ] Logo is placed correctly (top left nav + footer)
- [ ] Brand colors are used from brand.md variables
- [ ] Site is fully responsive (tested mentally at 375px, 768px, 1440px)
- [ ] All images have alt text and lazy loading
- [ ] Navigation has sticky behavior + mobile menu
- [ ] Scroll animations are on all major sections
- [ ] Contact form is present (last section or dedicated page)
- [ ] Footer has copyright + E&A Media credit + social links
- [ ] Meta tags and SEO basics are in place
- [ ] No placeholder text (no "Lorem ipsum")
- [ ] No hardcoded colors outside CSS variables

---

*E&A Media · etzioni-anderegg.ch · Bern, Switzerland*
*Rules version: 1.0 — update this file as your process evolves*
