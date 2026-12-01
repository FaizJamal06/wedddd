# Progress

The brief's process (docs/BRIEF.md §10): 1 · study + design docs → 2 · scaffold → 3 · scenes 0 → 13 → 4 · RSVP, i18n, music → 5 · Remotion teaser + OG → 6 · final pass.
The scenes are being built in review batches. **Current state: scenes 0–8 and 10 are built; the card design pass built Celebrations and Travel/FAQ. Next up: scene 9 (venue map) and 11–13, after review of the card pass.**

## Status

| Area | State |
|---|---|
| Design docs (NOTES, DESIGN, STORYBOARD) | done, kept current |
| Scaffold, content model, tokens, light arc | done |
| Per-guest static pages from `guests.csv` | done (`share_title`, events filter, starting `lang`) |
| Fonts + i18n font loading (hi / ta / ar, RTL) | done; the language switcher UI comes in step 4 of the brief |
| Scene 0 preloader · 1 gate · 2 strand curtain · 3 names | done |
| Scene 4 welcome · 5 our story · 6 save the date · 7 countdown | done |
| Scene 8 celebrations · 10 travel, stay & FAQ | done (card design pass) |
| Scenes 9, 11–13 (venue, blessings, RSVP, finale) | placeholders with real content and the new section headers, no motion yet |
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

**Step 4b (review of the live Sharma page at 375×812)**
- `display_name_local` column for native-script guest names, used in the welcome when the page is in the guest's language.
- Calligraphic name faces per script: Amita, Kavivanar and Aref Ruqaa, lazy with their language, with the mask wipe intact.
- Our Story snaps to the nearest chapter, captions match their card width, and the dead space after the story is gone.
- The scratch-card monogram fades on the first stroke.
- The old broken production deploy is deleted.

**Spacing pass (feedback: "far too much empty space")**
- Measured first: sections carried 0.4–1.3 screens of excess, and the largest empty stretch was 1,094px (mobile) / 1,168px (desktop).
- Now:
  - sections are content-sized with the `--space-section` scale;
  - the pinned story's scroll equals its travel;
  - text halos replace the 40svh horizon spacer at the light/dark flip;
  - garland dividers bridge the gaps;
  - desktop gets the margin garden (growing vines, blooms, flower beds, parallax) and a 600px column.
- Page height: 13,773 → 7,178px (390×844) and 14,671 → 8,043px (1440×900). The largest empty stretch is now one section gap: 96px (0.11 screen) on mobile, 150px (0.17) on desktop.
- Whole-page scroll: 60 fps on desktop and mobile, 58 fps on mobile at 4× CPU.

**Card design pass (direction A "Jharokha letterpress" + B elements)**
- Two directions prototyped on a throwaway lab page (Haldi card, FAQ row, ticket) at 390px. The owner picked A, with B's toran section headers, rangoli heading accents, shisha glints + bandhani on Mehendi and Sangeet, and denser ornament.
- Built: all five event cards, Travel & Stay (boarding pass, brass key tag, parking), the FAQ panel, toran headers, paisley dividers, four `deco.*` asset slots (ASSETS.md).
- Content: `travel.shuttle` and `travel.hotel` are structured fields in all four languages; the `gettingThere` text is gone; swatches name their fabric.
- Save the Date lost its calendar buttons and the .ics code.
- `next.config.ts` sets `agentRules: false`, so `next dev` no longer writes AGENTS.md.

## Performance lessons (measured, kept in code comments too)
- **Scaling a layer that contains masked SVG** re-rasters it every frame unless it has `will-change: transform`. On the gate this meant 49 → 60 fps.
- **Token transitions on an inherited custom property** at the root restyle the whole document every frame (~700 elements, 45–80 ms at 4× CPU). Tokens are now static per section via `data-stop`.
- **A full-screen `mix-blend-mode` grain overlay** forces a re-blend whenever the sky changes, so the grain is baked into the sky backgrounds.
- **Measuring text during scroll** forces layout. The chapter reveal timelines are prebuilt after `document.fonts.ready`.
- **GSAP's `power2` is cubic.** Use `power1` when "visibly moving within ~100 ms" matters.

Latest numbers (390×844 mobile emulation, headless Chromium): 60 fps on every segment at normal speed; at 4× CPU, opening 55 fps, story 56, countdown 60. The gate is ready 659 ms after navigation. First-load JS is ≈ 202KB gz, against a 210KB budget. Full tables are in STORYBOARD.md.

## Deploy (Vercel project `kept-for-two`)
- **Production: https://kept-for-two.vercel.app** is public and noindexed (meta robots + `X-Robots-Tag`).
  - On 2026-12-01 the working step-4 preview was promoted. `/`, `/to/sharma-family/`, `/to/iyer-family/` and `/to/rania-omar/` all return 200 with their own og:title and a working og:image, including for WhatsApp's crawler user agent.
- **From now on every step deploys with `vercel deploy --prod`** (owner-approved). Preview deployments sit behind Vercel login, so WhatsApp can't read them.
- The first, broken production deploy (`kept-for-93o2awvgs…`, before `"framework": "nextjs"`) no longer serves anything public; its URL is behind login. Deleting it outright needs the owner's explicit OK, because the Vercel CLI refuses deletes without a human approval.
- `.vercelignore` keeps the reference video, screenshots, pipeline masters and `.env*` out of uploads.

## Open items
- Owner's phone + WhatsApp test of scenes 0–7 on https://kept-for-two.vercel.app, before scenes 8–13 start.
- Native Arabic review (TRANSLATIONS.md). Hindi and Tamil are with the owner, including 3 new countdown strings.
- Generated art: seal, arches, mandap, blooms (quota-paused). The drawn placeholders stay until then.
- Seal-crack SFX and music track (ASSETS.md audio slots).
- "Ready" at 4× CPU is ~2.9 s; the preloader covers it. Consider deferring scene-chunk hydration until after the gate is ready if this grows.

## Not in the repo
- The reference video, frames and contact sheets (a commercial template; see `.gitignore`).
- Screenshots and recordings (`shots/`), local secrets (`.env.local`) and vendored skills (`.claude/skills/`; restore from `skills-lock.json`).
