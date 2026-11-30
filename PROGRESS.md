# Progress

The brief's process (docs/BRIEF.md §10): 1 · study + design docs → 2 · scaffold → 3 · scenes 0 → 13 → 4 · RSVP, i18n, music → 5 · Remotion teaser + OG → 6 · final pass.
The scenes are being built in review batches. **Current state: scenes 0–7 are built and reviewed. Next up is scenes 8–13, after review of the step-4 recordings and the deploy decision below.**

## Status

| Area | State |
|---|---|
| Design docs (NOTES, DESIGN, STORYBOARD) | done, kept current |
| Scaffold, content model, tokens, light arc | done |
| Per-guest static pages from `guests.csv` | done (`share_title`, events filter, starting `lang`) |
| Fonts + i18n font loading (hi / ta / ar, RTL) | done; the language switcher UI comes in step 4 of the brief |
| Scene 0 preloader · 1 gate · 2 strand curtain · 3 names | done |
| Scene 4 welcome · 5 our story · 6 save the date · 7 countdown | done |
| Scenes 8–13 (celebrations, venue, travel/FAQ, blessings, RSVP, finale) | placeholders with real content, no motion yet |
| Music system, RSVP adapter, language switcher | not started (brief step 4); the audio unlock on tap is already in place |
| Remotion teaser + per-guest OG images | not started (brief step 5); a generic `public/og/default.jpg` is in use |
| Generated art | doors delivered; seal, arches, mandap, blooms pending (`public/assets/generated/MANIFEST.md`) |

## Decisions by review round

**Checkpoint 1 (design docs)**
- Approved: marigold/jasmine strand curtain instead of fabric; the hybrid light arc; Motion and Howler dropped; blessing wall cut; gold, blush and sage never used as text.
- Fraunces for headings, body and labels; Pinyon Script for the names only; Noto Serif Devanagari / Noto Serif Tamil / Amiri, loaded only when that language is on screen.
- Names: a per-letter baseline mask wipe that works for any name in any script.
- Per-guest static pages from a CSV, approved.
- Taste skill removed. Motiscope skipped (frame-timing analysis was enough). Remotion is covered by the individual licence.

**Step 3 (opening)**
- Bundle analysed with `@next/bundle-analyzer`. The real first load is ≈ 197KB gz; my earlier 236KB counted the `noModule` polyfill. Only gsap core + ScrollTrigger load up front, and Lenis is lazy.
- The gate is never dead: an inline early-tap script, and loading → queued → ready seal states.
- `share_title` column in place of the "the … Family" heuristic.
- Generic OG placeholder image.
- TRANSLATIONS.md: Arabic flagged for native review; Hindi and Tamil reviewed by the owner.

**Step 4 (gate fixes + scenes 4–7)**
- Gate fills every phone with a warm dusk scene (indigo-to-amber sky, stone gateway, diyas).
- Doors visibly move by ~250 ms (`power1.inOut`), with a 3px latch jolt within 100 ms.
- The scroll cue has its own space.
- Scenes 4–13 are lazy chunks.
- Deploy a Vercel preview after every step.
- Stage restructure (Antigravity spec, `asset-pipeline/STAGE_RESTRUCTURE.md`):
  - no sky image; glow and rays in `--glow`;
  - `stage.arches` 16:9 strip sized to its band (centre crop on phones, not a full-viewport cover);
  - `stage.mandap` 4:3 bottom-centre;
  - `stage.blooms` 1:1, mirrored for the right corner;
  - art read from `public/assets/generated/`;
  - seal initials drawn in code.

## Performance lessons (measured, kept in code comments too)
- **Scaling a layer that contains masked SVG** re-rasters it every frame unless it has `will-change: transform`. On the gate this meant 49 → 60 fps.
- **Token transitions on an inherited custom property** at the root restyle the whole document every frame (~700 elements, 45–80 ms at 4× CPU). Tokens are now static per section via `data-stop`.
- **A full-screen `mix-blend-mode` grain overlay** forces a re-blend whenever the sky changes, so the grain is baked into the sky backgrounds.
- **Measuring text during scroll** forces layout. The chapter reveal timelines are prebuilt after `document.fonts.ready`.
- **GSAP's `power2` is cubic.** Use `power1` when "visibly moving within ~100 ms" matters.

Latest numbers (390×844 mobile emulation, headless Chromium): 60 fps on every segment at normal speed; at 4× CPU, opening 55 fps, story 56, countdown 60. The gate is ready 659 ms after navigation. First-load JS is ≈ 202KB gz, against a 210KB budget. Full tables are in STORYBOARD.md.

## Deploy (Vercel project `kept-for-two`)
- **Preview of the step-4 build (working):** behind Vercel login (deployment protection), so WhatsApp can't fetch it.
- **https://kept-for-two.vercel.app:** public and noindexed (meta + `X-Robots-Tag`), but still serving the first, broken deploy. Vercel auto-promoted the project's first deploy before `vercel.json` set `"framework": "nextjs"`, so its pages 404.
- **Pending owner decision**, one of:
  1. promote the working preview to production;
  2. turn off preview protection;
  3. delete the broken production deploy.
- `.vercelignore` keeps the reference video, screenshots, pipeline masters and `.env*` out of uploads.

## Open items
- Phone + WhatsApp in-app browser test of the pinned story, once a public URL works.
- Native Arabic review (TRANSLATIONS.md). Hindi and Tamil are with the owner, including 3 new countdown strings.
- Generated art: seal, arches, mandap, blooms (quota-paused). The drawn placeholders stay until then.
- Seal-crack SFX and music track (ASSETS.md audio slots).
- "Ready" at 4× CPU is ~2.9 s; the preloader covers it. Consider deferring scene-chunk hydration until after the gate is ready if this grows.

## Not in the repo
- The reference video, frames and contact sheets (a commercial template; see `.gitignore`).
- Screenshots and recordings (`shots/`), local secrets (`.env.local`) and vendored skills (`.claude/skills/`; restore from `skills-lock.json`).
