# CLAUDE.md: working notes for coding agents

Read first: `PROGRESS.md` (state and next step), `docs/BRIEF.md` (scope), `STORYBOARD.md` (scene specs and measured timings), `DESIGN.md` (rules).
The owner reviews in batches: build the requested scenes, then stop with recordings and timings. Don't start the next batch unasked.

## Commands
`npm run dev` · `npm run build` (static export to `out/`) · `npm run serve` (out/ on :4173) · `npm run check` (must pass) · `npm run translations`.
Bundle analysis: `ANALYZE=static npx next build --webpack` → `.next/analyze/client.html`. Count only non-`noModule` scripts when measuring first load.

## Where things live
- `content/wedding.ts` + `content/guests.csv`: all couple-specific content. Types in `content/types.ts`. Components never hard-code copy.
- `lib/theme.ts`: palette, light stops (sky, fg, accent, glow) and event palettes. It's the single source for CSS (`themeCss`) and for the contrast check.
- `lib/motion.ts`: the only place GSAP is set up (core + ScrollTrigger up front). Import gsap from here. Other plugins load lazily inside the scene that needs them.
- `components/Invitation.tsx`: the scene `plan` (order, light stop, height, bleed). Scenes 4–13 load through `next/dynamic`.
- `components/scenes/*`: one component per scene (all 13 built); `props.ts` is the shared `SceneProps`. CSS: `opening.css` (0–3), `scenes.css` (4–7), `cards.css` (8, 10), `closing.css` (9, 11–13).
- `components/art/keepsakes.tsx`: marigold swag, kalash, shagun envelope, jaali corner (the diya lives in `opening.tsx`, first-load). `components/art/names.tsx`: the jharokha window, flourish, filigree, parakeets. `lib/tilt.ts`: tilt/mouse input for the names parallax. `lib/rsvp.ts`: the RSVP adapter (`mock` saves to localStorage; `sheets` / `formspree` POST to `rsvp.endpoint`).
- `components/art/ornaments.tsx`: the card system's ornaments and every pattern tile; `ornamentCss()` turns tiles into CSS custom properties (injected by `app/layout.tsx`). Card styles live in `components/scenes/cards.css`.
- `components/art/*`: drawn placeholders. `components/env.tsx` `<Slot>` swaps in `/assets/generated/{scene}/{name}.webp` when the file exists (detected at build by `lib/assets.ts`).
- `app/layout.tsx`: fonts, theme CSS, and the inline early-tap script (`window.__kft`). `app/to/[slug]`: per-guest pages.

## Rules learned the hard way
- **Text tokens are static per section** (`data-stop` → `--fg`, `--accent`, `--glow`, …). Never swap or transition tokens on `.inv` or `:root` during scroll: it restyles the whole document every frame.
- **Animate only transform, opacity and clip-path.** Elements whose transform animates with masks or large content need `will-change: transform` while animating.
- **No `mix-blend-mode` full-screen overlays over scrolling content.**
- **Don't measure layout inside scroll callbacks.** Prebuild timelines after `document.fonts.ready`.
- **Language fonts:** language stacks put the bare web-font family before next/font's local fallback (`--ff-fraunces`, `--ff-script`), otherwise Times New Roman swallows Arabic. Arabic never gets letter-spacing. hi/ta/ar never get synthesized italics.
- **Names and titles are never split into spans** (it breaks script shaping). Use `lib/write.ts` (measured baseline mask).
- **Reduced motion:** every scene has a crossfade-only or static version, and nothing stays hidden.
- **Budgets:** first-load JS ≤ 210KB gz; 60 fps at normal speed; check 4× CPU throttle too.

## Verify like this
Build, serve `out/`, then use Playwright: 390×844 with `isMobile` + `hasTouch`, DPR 2, plus 1440×900. Measure frames in a rAF probe, and use CDP `Emulation.setCPUThrottlingRate` for 4×.
Record with a context that has `recordVideo`. When a frame rate drops, take a trace and look at `UpdateLayoutTree` element counts before guessing.

## Never
- Commit or deploy `reference/` media (someone else's commercial template), `.env*` or `shots/`.
- Hard-code couple content in components.
- Skip the deploy check: each step ships with `vercel deploy --prod` to https://kept-for-two.vercel.app (owner-approved). Then verify the four pages return 200 with the right og:title and og:image, plus noindex.
- Delete Vercel deployments without the owner's explicit yes.
