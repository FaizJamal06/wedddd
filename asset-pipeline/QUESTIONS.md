# Asset Pipeline Questions (Resolved)

1. **`gate.seal` monogram vs. no-text rule** — **RESOLVED:**
   - Generate **without** any letters or monogram: blank vermilion/sindoor red wax seal (`DESIGN.md`) with decorative embossed rim and smooth slightly recessed centre where code renders the initials. No crack in the image (crack is animated in code).

2. **Deliverable path & format** — **RESOLVED:**
   - Save RGBA PNG masters in `asset-pipeline/masters/`.
   - Save only `.webp` files (quality ~90, with alpha where transparent) in `public/assets/generated/`, mirroring `ASSETS.md` (`generated/gate/door-left.webp`, `generated/stage/sky.webp`, etc.). No PNGs in `public/`. Do not edit `lib/assets.ts`.

3. **`gate.door-left` & `gate.door-right` symmetry** — **RESOLVED:**
   - Do **not** mirror. Generate the closed double door as ONE `9:16` front-lit image with a clean straight vertical seam exactly in the centre, crop to `1:2`, split at the seam into `door-left` and `door-right`, and resize each to `640×2560`. Document the exact split position in `public/assets/generated/MANIFEST.md`.
