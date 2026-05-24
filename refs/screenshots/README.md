# /refs/screenshots/

Drop screenshots of sites you want to rebuild or reference here.

## How to use

1. Take a full-page screenshot of the target site
   - **Chrome extension:** GoFullPage (free, one click)
   - **Mac:** Cmd+Shift+3 for partial, or use browser DevTools
   - **Firefox:** Screenshot button in dev tools

2. Name the file clearly:
   - `[clientname]-original.jpg` — client's current site to be replaced
   - `[sitename]-desktop.jpg` — reference for a specific style
   - `[sitename]-mobile.jpg` — mobile reference
   - `[feature]-reference.jpg` — reference for a specific section/feature

3. Tell Cursor:
   ```
   "Rebuild the layout from /refs/screenshots/[clientname]-original.jpg
   but use the brand from /content/brand.md and copy from /content/copy.md"
   ```

## What Cursor does with screenshots

- Reads the layout structure and section order
- Copies the spacing ratios and visual hierarchy
- Does NOT copy exact colors (uses brand.md instead)
- Does NOT copy fonts (uses brand.md instead)
- Does NOT copy logos or images (uses /assets/ instead)
