# Wedding Invitation Website: Claude Code Build Prompt

The original brief, kept verbatim. Decisions that changed parts of it are recorded in PROGRESS.md and DESIGN.md §2.

---

## STEP A: You run these first (inside Claude Code, before pasting the prompt)

```
/plugin install frontend-design@claude-plugins-official
/plugin marketplace add greensock/gsap-skills
/plugin marketplace add github:KumarSashank/motiscope
/plugin install motiscope@motiscope
/reload-plugins
```

Then create the project folder, put the reference video inside it at `reference/ref.mp4`, and make sure `ffmpeg` is installed (motiscope needs it).

---

## STEP B: Paste everything below this line into Claude Code

---

# Brief: "Kept for Two", a cinematic wedding invitation website (demo)

For this project you're five people at once: **creative director, UX designer, storyteller, motion designer, and senior frontend engineer**. I want a wedding invitation website that feels like opening something precious. It should be cinematic, tactile and emotional, and should make guests text the couple "WHAT is this invite 😭". It's a demo. Every image will be stock or AI-generated later, so build a strong placeholder system now.

A reference video is at `reference/ref.mp4`. Use it for **mechanics and pacing**. Don't clone its artwork, layout or branding. It's someone else's commercial template, and ours has to beat it, not copy it.

## 0. Tooling setup (do this first)

Install these project-level skills, then read each SKILL.md before you design anything:

```bash
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"
npx skills add https://github.com/Leonxlnx/taste-skill --skill "image-to-code"
npx skills add https://github.com/greensock/gsap-skills
npx skills add remotion-dev/skills
```

Optional, only if we decide on a WebGL moment (see §6):
```bash
npx skills add emalorenzo/three-agent-skills --skill r3f-best-practices
```

Also use the `frontend-design` and `motiscope` plugins I installed.

**Skill discovery:** search skills.sh and claudemarketplaces.com for skills that would really help with: smooth scroll (Lenis), canvas particle systems, scroll-driven SVG, web audio, i18n with RTL. Install one only if (a) it comes from the library's official org or is widely used, (b) you've read its SKILL.md, and (c) it doesn't run install scripts. Give me a short list of what you installed and why. Skip anything that just repeats what we already have.

## 1. Study the reference

1. Run `/motiscope:analyze reference/ref.mp4` on the opening sequence (0–8s: seal → doors → curtains → reveal). Get real timing and easing curves.
2. Extract frames (`ffmpeg -i reference/ref.mp4 -vf fps=2 reference/frames/%03d.png`) and review the whole scroll.
3. Write `reference/NOTES.md` covering what works (the ritual of tapping to open, layered depth, the scratch-to-reveal surprise, a calm vertical rhythm) and what's weak, which we'll fix. Weak spots: after the opening, the story collapses into a static info page. The vine borders are wallpaper, not narrative. There's no couple story, no per-guest personalization, no add-to-calendar, and no sharing.

## 2. Creative concept (develop this, push it further)

**Concept: the scroll is the wedding day.** The guest enters through a garden gate in the morning. As they scroll, the light moves from soft dawn (Haldi gold) to golden hour (the ceremony) to night (reception lanterns and fireworks). The whole page is one continuous lighting arc driven by scroll progress, through CSS custom properties for sky tint, shadow warmth and ambient glow. The garden also **grows as you scroll**: vines draw themselves along the edges (SVG stroke + ScrollTrigger) and blooms open at section milestones, instead of the static wallpaper borders in the reference.

Tone: romantic, warm and heirloom-grade, with a touch of playful surprise. Indian wedding context (Mehendi, Haldi, Sangeet, Wedding, Reception), done with modern restraint, not kitsch.

## 3. Storyboard (the scenes)

Treat each scene like a film shot. Each one has one emotional job, one hero motion and one interaction.

| # | Scene | Emotional job | Hero motion / interaction |
|---|-------|--------------|---------------------------|
| 0 | **Preloader** | Anticipation | The couple's monogram draws itself in gold ink (SVG stroke) while scene-1 assets load. Only gate on what's needed for the opening. Never wait on the full page. |
| 1 | **The Gate** | Ritual | Carved double doors / gate with a wax-seal medallion: "Tap to open". The tap is also the **audio unlock** (browsers block autoplay, and this makes the restriction feel intentional). Seal cracks → doors swing open in 3D perspective (rotateY, slight camera push-in) → light blooms through the gap. |
| 2 | **The Curtain** | Reveal | Layered fabric curtains draw back with staggered timing and a soft sway. The garden stage behind uses 4–5 parallax depth layers (foreground blooms, mid fountain or mandap, back arches, sky). |
| 3 | **Names** | Joy | "We're getting married" fades in, then the names write themselves in script (SVG path draw or SplitText mask), with the parents' lines settling underneath. Petals drift (canvas particles, low count). "Scroll" cue breathes gently. |
| 4 | **Personal welcome** | Belonging | Personalized line from the URL: `?to=Sharma%20Family` → "Dear Sharma Family, you're part of our story." Falls back to a general welcome. |
| 5 | **Our Story** | Connection | Pinned horizontal scroll through 4–5 chapters (how we met → first trip → the proposal → today). Polaroid-style frames slide past at different parallax speeds, and handwritten captions draw on. |
| 6 | **Save the Date** | Surprise | Scratch-to-reveal (canvas, works with touch and mouse) on a sealed card or heart. At 60% scratched it auto-completes → confetti burst + `navigator.vibrate(30)` → buttons: **Add to Google Calendar** / **Download .ics**. |
| 7 | **Countdown** | Excitement | Flip-digit countdown (days/hours/min/sec), animated per digit and not per frame. |
| 8 | **The Celebrations** | Clarity | One card/chapter per event (Mehendi, Haldi, Sangeet, Wedding, Reception). Each has its own sub-palette tied to the light arc, plus date, time, venue, dress-code swatches and a map link. Cards reveal as you scroll; tapping one expands it (Flip or layout animation). |
| 9 | **Venue** | Confidence | Illustrated stylized map card with an animated route line (MotionPath) + "Open in Google Maps" deep link. Only lazy-load a real map embed on tap. |
| 10 | **Travel, Stay & FAQ** | Ease | Accommodation, transport/shuttle, parking, and an FAQ accordion (kids? plus-ones? photography?). Calm, quick to scan. |
| 11 | **Gifts / Blessings** | Warmth | Short, gracious copy. Optional "send a blessing" message wall. |
| 12 | **RSVP** | Commitment | Name, attending per event (checkbox per event), guest count, dietary notes, message. On submit, the form folds into an envelope, a wax seal stamps it, and it flies off. Use an adapter: Google Sheets via Apps Script **or** Formspree, plus a localStorage mock for the demo. |
| 13 | **Finale** | Lingering joy | Night sky: lanterns rise / soft fireworks. "We can't wait to celebrate with you." Monogram. **Share** button (Web Share API → WhatsApp fallback link). |

**Persistent UI:** music toggle (fades in and out, never cuts abruptly), language switcher (English, Hindi, Tamil, Arabic with full **RTL** layout), and a small floating RSVP pill once the guest is past Scene 8.

## 4. Design system

Write `DESIGN.md` first. Let the taste skill drive the decisions, starting from this direction:

- **Palette:** sage (#7C8B6F), ivory/parchment (#F3EBDD), antique gold (#B89B5E), blush rose (#D9A5A0), deep moss (#3E4A36). Each event gets its own sub-accent (Haldi turmeric, Mehendi henna green, Sangeet magenta, Wedding red-gold, Reception midnight + champagne). The light arc shifts all of these through CSS variables.
- **Type:** one refined display serif (e.g. Cormorant Garamond or a stronger alternative you justify), one script for names only (never for body or labels), and one clean small-caps style for dates and labels. Body must stay readable on a phone at arm's length.
- **Texture:** subtle paper grain, embossed or letterpress feel on cards, gold foil done with gradients and a moving specular highlight (cheap, no WebGL). No drop-shadow soup.
- **Ornament:** original SVG flourishes and dividers. Don't trace the reference.
- **Layout:** mobile-first single column at 390×844. Desktop shows the phone composition centered with the garden extended into the side margins as atmosphere. Don't build a stretched mobile layout.

## 5. Motion language (rules)

- **One owner per job:** GSAP + ScrollTrigger owns timelines and everything scroll-linked (SplitText, DrawSVG, MotionPath and Flip are all free now). Motion (Framer Motion) is used only for component micro-interactions and presence, never on the same element as GSAP. Lenis handles smooth scroll and is synced to ScrollTrigger.
- Easing personality: slow-in, soft-settle (think fabric and paper, not UI). No bouncy springs on anything ceremonial. Small playful springs are fine on buttons and confetti.
- Animate only `transform`, `opacity`, `clip-path` and `filter` (sparingly). No layout properties.
- Every scene has a **reduced-motion version** (`prefers-reduced-motion` / `gsap.matchMedia`): crossfades instead of motion, content fully visible.
- Nothing should loop forever in a way that drains a battery. Pause particles and ambient loops when off-screen or when the tab is hidden.

## 6. Tech stack

- **Next.js (App Router) + TypeScript + Tailwind v4**, static export (deployable to Vercel).
- GSAP (+ plugins), Lenis, Motion, canvas-confetti, Howler (audio fades).
- **WebGL is optional and must earn its place.** If you propose one R3F/shader moment (e.g. the light bloom through the gate, or the night-sky finale), it has to hold 60fps on a mid-range Android, with a canvas/CSS fallback. Default to no WebGL.
- **Remotion lives in a separate `/teaser` package** and reuses the same content config + assets. It renders: (1) a 9:16, 15-second "Save the Date" reel for WhatsApp Status / Instagram Stories, and (2) a 1200×630 OG image (and optional short OG video). Don't ship Remotion in the website bundle.

## 7. Content & data model (make it a template)

All couple-specific content lives in **one file**, `content/wedding.ts` (typed): couple names, parents, story chapters, events (name, date, time, venue, coordinates, dress code, palette key), venue, travel, FAQ, RSVP endpoint, music track, and i18n strings per language. Swapping this file + `/public/assets` should produce a whole new wedding with no component edits. Use placeholder couple "Aarav & Meera" and dates in early 2027.

## 8. Asset slots (images come later)

- Build every visual with **named asset slots** and good-looking placeholders (gradient + SVG silhouettes), so the demo already looks intentional.
- Parallax scenes need **separate transparent layers**, not flat images.
- Generate `ASSETS.md`: a shot list with, for each slot, filename, dimensions, format (AVIF/WebP + PNG source for layers), which scene it's for, layer depth, and a **ready-to-use AI image prompt** written in one consistent art direction so all the generated images match.
- Same for audio: one track slot, plus 2–3 optional SFX (seal crack, paper, confetti pop) kept very subtle.

## 9. Real-world constraints (most guests open this from WhatsApp on a phone)

- Test in-app browser behavior: use `100dvh`, handle safe-area insets, don't assume autoplay, and make sure the WhatsApp/Instagram webview doesn't break the scroll pinning.
- **WhatsApp link preview:** proper OG title, description and image (from the Remotion still). The preview is the first impression.
- Performance budget: LCP < 2.5s on simulated 4G, first scene interactive fast, lazy-load everything below the fold, images responsive and AVIF/WebP, keep particle counts low on low-end devices (detect via `navigator.hardwareConcurrency` / `deviceMemory`).
- Accessibility: "Tap to open" is a real `<button>`, everything is keyboard reachable, text contrast holds on textured backgrounds, there's a skip-intro link, and the scratch card has a "Reveal" button alternative.

## 10. Process & checkpoints

1. **Stop after:** tooling installed + `reference/NOTES.md` + `DESIGN.md` + a written storyboard with timing per scene. Show me these and **wait for my go** before building.
2. Scaffold the project + content model + design tokens + light-arc system.
3. Build scene by scene in order (0 → 13). After each scene, take Playwright screenshots at 390×844 and 1440×900 (plus a short screen recording of the opening, if you can) and check them against the storyboard yourself before moving on.
4. Build the RSVP adapter, i18n + RTL, and the music system.
5. Build the Remotion teaser + OG image.
6. Final pass: Lighthouse (mobile), reduced-motion run-through, RTL run-through, console clean, no layout shift during the opening.

## 11. Definition of done

- The opening (gate → curtain → names) gives a real "wow" on a phone and runs at 60fps.
- The scroll reads as one continuous story from dawn to night, not a stack of sections.
- Every event detail is findable within 2 taps.
- Swapping `content/wedding.ts` re-skins the whole site.
- `ASSETS.md` is complete enough that I can generate all the images in one sitting.
- `README.md` explains how to run it, how to change the content, how to connect RSVP to Google Sheets, how to render the teaser, and how to deploy.

Make bold choices and explain them briefly. If something in this brief would make the result worse, tell me and propose a better version.
