# /assets/photos/

## Subfolder structure

```
photos/
├── hero/           ← hero-01.jpg, hero-02.jpg, og-image.jpg (1200×630)
├── gallery/        ← 01.jpg, 02.jpg, 03.jpg ... (numbered)
├── team/           ← firstname-lastname.jpg
└── client-work/    ← photos E&A Media shot for this client
```

## Image specs

| Folder | Dimensions | Max size | Format |
|---|---|---|---|
| hero/ | min 1920×1080 | 800KB | JPG 80% |
| gallery/ | min 800×600 | 300KB | JPG 80% |
| team/ | min 600×800 | 200KB | JPG 85% |
| og-image | exactly 1200×630 | 300KB | JPG |

**Compress images before adding:** squoosh.app

## Cursor behavior

- "Add the hero image" → uses `/photos/hero/hero-01.jpg`
- "Add the gallery" → uses ALL images in `/photos/gallery/`
- "Add team photos" → uses images in `/photos/team/`
- Never uses placeholders — only real images from this folder
