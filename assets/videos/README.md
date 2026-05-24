# /assets/videos/

Place video files here for hero backgrounds.

## Files

- `hero-bg.mp4` — hero background video (desktop)
- `hero-bg-mobile.mp4` — lighter version for mobile (optional)
- `hero-bg-poster.jpg` — first frame as fallback image

## Video specs

| Property | Target |
|---|---|
| Format | MP4 (H.264) |
| Resolution | 1920×1080 |
| Duration | 10–30 seconds (loops) |
| File size | Max 10MB for hero background |
| Audio | None (muted autoplay) |
| Framerate | 24–30fps |

## Compression tools

- Handbrake (free) — for compression
- Adobe Premiere → Export → H.264
- Online: cloudconvert.com/mp4-compressor

## HTML usage (already in index.html)

```html
<video autoplay muted loop playsinline poster="/assets/videos/hero-bg-poster.jpg">
  <source src="/assets/videos/hero-bg.mp4" type="video/mp4">
</video>
```

`playsinline` is required for autoplay on iOS.
