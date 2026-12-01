# Kept for Two

A cinematic wedding-invitation website (demo couple **Aarav & Meera**, February 2027). The scroll *is* the wedding day: a guest taps a wax seal, the gate swings open at dawn, and the light moves through golden hour to a night of lanterns.

Next.js 16 (App Router, static export) · TypeScript · Tailwind v4 · GSAP + ScrollTrigger · Lenis (desktop only).

## Run it

```bash
npm install
npm run dev            # http://localhost:3000
npm run build          # static site in out/
npm run serve          # serve out/ on http://localhost:4173
npm run check          # contrast of every light stop and event card + unit checks (CSV, handwriting, scratch)
npm run translations   # regenerate TRANSLATIONS.md from content/wedding.ts
```

Guest pages: `/to/sharma-family/`, `/to/iyer-family/`, `/to/rania-omar/` (generated from `content/guests.csv`). The main page also takes `?to=Name` and `?lang=hi|ta|ar`.

## Make it a different wedding
Edit `content/wedding.ts` (couple, events, story, travel, FAQ, translations) and `content/guests.csv`, then drop art into `public/assets/generated/` (see `ASSETS.md`). Component code doesn't change.

## Where things are written down

| File | What |
|---|---|
| [docs/BRIEF.md](docs/BRIEF.md) | The original brief |
| [PROGRESS.md](PROGRESS.md) | What's built, decisions taken at each review, open items, next step |
| [DESIGN.md](DESIGN.md) | Design system: palette and contrast, light arc, type and i18n fonts, motion rules, budgets, checks |
| [STORYBOARD.md](STORYBOARD.md) | Every scene with timings, plus measured timings for the built ones |
| [ASSETS.md](ASSETS.md) | Image and audio slots, sizes and generation prompts |
| [TRANSLATIONS.md](TRANSLATIONS.md) | Every localised string; Arabic is flagged for native review |
| [reference/NOTES.md](reference/NOTES.md) | Study of the reference video (the video itself isn't in the repo) |
| [CLAUDE.md](CLAUDE.md) | Working notes for coding agents |
