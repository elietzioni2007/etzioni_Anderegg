# E&A Media — Website Foundation
### Quick-start system for building client websites fast

---

## ⚡ QUICK START (New client in 10 minutes)

### Step 1 — Copy this folder
Rename it to the client name:
```
ea-media-foundation/  →  garagemüller-website/
```
Or on GitHub: click **"Use this template"** → name it `ea-[clientname]-website`

### Step 2 — Fill in the 3 content files (this is all YOU do)
```
content/brand.md      ← colors, fonts, logo, social links, tone
content/copy.md       ← all text for the site
content/sections.md   ← which sections, which layout style
```

### Step 3 — Drop in the assets
```
assets/logos/         ← logo.svg, logo-white.svg, favicon.ico
assets/photos/hero/   ← hero-01.jpg (main background photo)
assets/photos/gallery/← all portfolio/work photos
assets/photos/team/   ← team portraits (if needed)
assets/videos/        ← hero-bg.mp4 (if using video hero)
```

### Step 4 — Open Cursor and tell it:
```
"Read all files in /content/ and /assets/, then build the site 
following the rules in /.cursor/rules.md"
```

**That's it.** Cursor knows everything from here.

---

## 📁 FOLDER STRUCTURE

```
ea-media-foundation/
├── .cursor/
│   └── rules.md          ← Cursor's brain — rules for every build
│
├── assets/
│   ├── logos/            ← logo.svg, logo-white.svg, logo-dark.svg, favicon.ico
│   ├── photos/
│   │   ├── hero/         ← hero-01.jpg, hero-02.jpg, og-image.jpg (1200×630)
│   │   ├── gallery/      ← all portfolio/gallery images (numbered: 01.jpg, 02.jpg...)
│   │   ├── team/         ← team portraits
│   │   └── client-work/  ← photos E&A made for the client
│   ├── videos/           ← hero-bg.mp4 (compressed, <10MB), hero-bg-poster.jpg
│   └── icons/            ← custom SVG icons
│
├── content/
│   ├── brand.md          ← CLIENT BRAND: colors, fonts, logo, social, tone
│   ├── copy.md           ← ALL TEXT: every word for every section
│   └── sections.md       ← PAGE STRUCTURE: which sections, which layouts
│
├── refs/
│   ├── inspo-sites.md    ← visual references (pletor.ai, porsche.com, etc.)
│   └── screenshots/      ← screenshots of sites to rebuild
│
├── src/
│   ├── css/
│   │   ├── style.css     ← main styles (variables, components, layout)
│   │   ├── animations.css← all reveal animations and keyframes
│   │   └── responsive.css← all breakpoints and mobile styles
│   └── js/
│       ├── main.js       ← nav, scroll, menu, form, lightbox
│       └── animations.js ← scroll reveal, counter, parallax, active nav
│
└── index.html            ← complete HTML template (all sections pre-built)
```

---

## 🗣️ CURSOR COMMANDS — copy & paste these

### Build from scratch
```
Read /content/brand.md, /content/copy.md, and /content/sections.md.
Check what's available in /assets/. Then build the full website following
all rules in /.cursor/rules.md. Use the images from /assets/photos/ —
no placeholders.
```

### Rebuild an existing site
```
Look at the screenshot in /refs/screenshots/[filename].png.
Recreate this layout but apply the brand from /content/brand.md
and the copy from /content/copy.md. Follow /.cursor/rules.md.
```

### Add a section
```
Add a [SECTION TYPE] section between [SECTION A] and [SECTION B].
Use the content from /content/copy.md under [SECTION NAME].
Follow the CSS and HTML rules in /.cursor/rules.md.
```

### Swap an image
```
Replace the hero image with /assets/photos/hero/hero-02.jpg.
Keep all styles and classes exactly the same.
```

### Change colors
```
Update the CSS variables in src/css/style.css.
New primary color: #[HEX]. New accent: #[HEX].
Check /content/brand.md for the full color scheme.
```

### Make it look like a reference
```
Make this site feel like the [NAME] reference in /refs/inspo-sites.md.
Keep the client's brand colors and fonts from /content/brand.md.
Don't copy the reference site's colors or actual design — just the mood.
```

### Make it mobile
```
Check the responsive.css and make sure the site works perfectly at
375px (iPhone SE), 768px (iPad), and 1440px (desktop).
Fix any layout breaks following the rules in /.cursor/rules.md.
```

---

## 📸 PHOTO NAMING GUIDE

Use this naming convention so Cursor knows where things go:

```
assets/photos/hero/
  hero-01.jpg          ← main hero (landscape, min 1920×1080)
  hero-02.jpg          ← alternate hero
  og-image.jpg         ← social share image (exactly 1200×630)

assets/photos/gallery/
  01.jpg               ← just number them
  02.jpg
  03.jpg
  ...

assets/photos/team/
  firstname-lastname.jpg   ← full name, lowercase, hyphenated

assets/logos/
  logo.svg             ← primary logo (SVG preferred)
  logo-white.svg       ← white version (for dark backgrounds)
  logo-dark.svg        ← dark version (for light backgrounds)
  favicon.ico          ← 16×16 and 32×32 inside one .ico file
  favicon.png          ← 512×512 for Apple touch icon
```

**Image specs for web:**
| Use | Min size | Max file size | Format |
|---|---|---|---|
| Hero background | 1920×1080 | 800KB | JPG (80% quality) |
| Gallery | 800×600 | 300KB | JPG (80% quality) |
| Team portraits | 600×800 | 200KB | JPG (85% quality) |
| OG image | 1200×630 | 300KB | JPG |
| Logo | — | 50KB | SVG (always) |

*Tip: Compress images at squoosh.app before adding to the folder.*

---

## 🚀 DEPLOYMENT

### Netlify (recommended — free, fast)
1. Push to GitHub
2. Go to netlify.com → "Add new site" → "Import from Git"
3. Connect your repo → click Deploy
4. Custom domain: Site settings → Domain management

### Vercel (alternative)
1. vercel.com → "New Project" → import GitHub repo
2. Click Deploy — live in 30 seconds

### Contact form (Formspree)
1. Go to formspree.io — create free account
2. New form → copy the form ID
3. Replace `xyzabcde` in index.html with your real ID

---

## 🛠️ GITHUB SETUP

### Set this as a template (do once)
1. Push this folder to GitHub as `ea-media-foundation`
2. Go to Settings → check **"Template repository"**
3. For every new client: click "Use this template" on GitHub
4. Name the new repo `ea-[clientname]-website`
5. Clone to your computer → open in Cursor → build

### Useful `.gitignore` contents:
```
.DS_Store
Thumbs.db
*.log
node_modules/
.env
```

---

## 📋 LAUNCH CHECKLIST

Before delivering any site to a client:

**Content**
- [ ] All [PLACEHOLDER] text replaced with real content
- [ ] All images are real (no Lorem Ipsum, no picsum)
- [ ] Logo correct and links to homepage

**Technical**
- [ ] Mobile tested at 375px, 768px, 1440px
- [ ] All links work
- [ ] Contact form tested (sends an actual email)
- [ ] Favicon shows in browser tab

**Legal (Swiss)**
- [ ] Impressum page exists
- [ ] Datenschutzerklärung page exists
- [ ] Cookie banner if analytics are used

**SEO**
- [ ] Page title set
- [ ] Meta description set
- [ ] OG image (1200×630) uploaded
- [ ] Google Analytics / Search Console if client wants it

**Performance**
- [ ] All images compressed
- [ ] Lighthouse score 85+ (test at pagespeed.web.dev)

---

*E&A Media · etzioni-anderegg.ch · Bern, Switzerland*
*This is your foundation — update the rules.md as you learn what works.*
