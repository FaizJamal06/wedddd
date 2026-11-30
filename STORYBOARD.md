# STORYBOARD.md — "Kept for Two"

Placeholder couple **Aarav & Meera**, monogram **A·M**. Placeholder events, Feb 2027:
Mehendi Thu 18 Feb 4:00 PM · Haldi Fri 19 Feb 10:00 AM · Sangeet Fri 19 Feb 7:30 PM · Wedding Sat 20 Feb 5:30 PM · Reception Sun 21 Feb 8:00 PM.

Timings in **ms** are timeline-driven, with t = 0 at the event named. Lengths in **svh** are scroll distance.
Light stops are defined in `DESIGN.md` §3. Each scene lists: job · hero motion · interaction · reduced-motion version.

Total page length is about **22 screens** (the reference is about 10). The pinned story accounts for 4 of them.

---

## Opening (timeline-driven, scroll locked until the names start)

### 0 · Preloader · *anticipation* · light `predawn`
- Gates on the gate scene only: the inline SVG, two preloaded woff2 files (Fraunces subset, Pinyon glyphs for the names) and the door images. Scenes 4–13 are separate lazy chunks that hydrate on their own, so they never delay the gate.
- 0 → 1100 ms: the toran ring draws in gold (DrawSVG 0 → 100%, `ink`).
- 500 → 1100: initials A·M clip-wipe in, 150 ms stagger.
- On ready (but not before 900 ms, and never later than 2500 ms): monogram scales 1 → 0.9, opacity → 0 over 600 ms. The gate fades in underneath.
- *Reduced:* static monogram with a 300 ms fade.

### 1 · The Gate · *ritual* · light `predawn → dawn`
**Idle (step 4):** a warm dusk scene fills the screen on every phone size:
- an indigo-to-amber sky with stars;
- a sandstone gateway (piers, cusped arch, rosettes, chhatris against the sky) with the garden wall either side;
- two diyas glowing on the threshold.

The carved doors sit *behind* the arch, so it hides their square tops. 8–12 dust motes drift through a sliver of light at the seam (CSS, paused when hidden).
The scene is a 400×860 box fitted to the screen height: narrower phones crop a few px of pier, and wider screens see the CSS background continue the same sky, wall and steps, so there are no bars. The top stays dark, so the bloom still lands.
Below the seal: "Tap to open" (label style). Bottom of screen: "Skip intro", which is first in Tab order.

**The gate is never dead** (step 3). The seal has three states:
- `loading`: a slow shimmer sweeps across the wax, the label at 55%.
- `queued`: the seal is pressed in and the shimmer runs faster. The tap was heard and the page is still loading.
- `ready`: the glow breathes on a 2800 ms loop, the label at 100%.

A tiny inline script in `<head>` catches taps on the seal or Skip before React hydrates. It does the audio unlock inside the gesture, and replays the tap once when the page is ready. Press feedback (`scale: 0.97` on `:active`) is pure CSS, so it works before any JS.
The timeline is built when the gate becomes ready, not on tap, so the tap frame only presses play.

**On tap** (t = 0, inside the click handler: `AudioContext.resume()`, start `<audio>` at gain 0):

| t (ms) | What | Ease |
|---|---|---|
| 0 → 80 | Seal presses to scale 0.96 (instant feedback) | `settle` |
| 30 → 90 | **Latch release:** both doors spring 3px apart and stay there. `vibrate(10)`. | `power3.out` |
| 80 → 420 | Seal cracks along its jagged split. Halves part ±6px and turn ±8°. SFX `seal-crack` at −18 dB. | `play` (the only playful beat) |
| 200 → 700 | Mauli thread slackens and drops, halves fall 40px and fade | `power2.in` |
| 120 → 1620 | **Doors swing inward**: rotateY to ±105°, hinged at the outer edges, `perspective: 1200px`. The door faces darken by up to 35% as they turn. | `swing` (`power1.inOut`) |
| 120 → 2120 | Camera push-in: the whole gate scales 1 → 1.12 (`will-change: transform`, else Chrome re-rasters the masked scene every frame) | `power2.inOut` |
| 300 → 1550 | **Light bloom** through the gap (0.2 → 1.6, opacity 0 → 1 → 0.55), with a screen-blended spill across the stone (skipped on low-tier devices) | `light` |
| 1550 → 2050 | The gate fades and is removed | `power1.out` |
| 600 → 3100 | Music gain 0 → 0.6 | linear ramp |

Compared with the reference: feedback at 80 ms instead of 800 ms of dead time.
*Reduced:* the gate fades out over 400 ms and music still starts.

### 2 · The Strand Curtain · *reveal* · light `dawn`
Behind the gate hang 18 strands of marigold and jasmine (the *ladi*). Behind them is the stage:
- a sun glow and light rays, drawn in the scene's `--glow` colour (no image);
- `stage.arches`, a 16:9 strip sized to the bottom 45% (a centre crop on phones, full width on desktop);
- `stage.mandap`, bottom-centre;
- `stage.blooms` in each corner, one image mirrored;
- petals.

See ASSETS.md for the details.

| t (ms, same clock) | What | Ease |
|---|---|---|
| 1500 → 3200 | Strands part **from the centre outward**: each moves x ±(40–55vw) with a −6° to +6° swing, 900 ms each, 45 ms stagger by distance from centre | `heavy` |
| 2400 → 3600 | Settle sway: each strand does 2 decaying oscillations (amplitude 4° → 0) | `fabric` |
| 1500 → 3400 | Stage push-in at depth-relative rates: front 1.15 → 1, mid 1.08 → 1, back 1.04 → 1 | `settle` |
| 2600 → | Petals start: canvas with 14 petals (6 on the low tier), slow fall, paused off-screen | — |

The gate's last 400 ms overlaps the strands' first 400 ms, so they read as one continuous reveal, not two separate ones.
*Reduced:* strands are absent, the stage is shown at rest, no petals.

### 3 · Names · *joy* · light `dawn`
| t (ms) | What | Ease |
|---|---|---|
| 2900 | Scroll unlocks | — |
| 2900 → 3300 | Marigold divider draws from its centre | `ink` |
| 3000 → 3600 | "We're getting married" (label style) rises 8px and fades in | `settle` |
| 3300 → 4150 | **Aarav** writes: a soft mask travels along the baseline in writing direction, ~110 ms per letter (scaled by letter width) plus a 40 ms pause at each join. A gold nib glint rides the mask edge and the foil fill is already in place. | `ink` per letter |
| 4100 → 4400 | The joiner (`&`, or `و` in Arabic) fades in | `settle` |
| 4200 → 5100 | **Meera** writes | `ink` per letter |
| 4700 → 5300 | Parents' lines settle (y 6 → 0), 120 ms stagger | `settle` |
| 5200 → 5800 | Foil specular sweep across both names, once | `power2.inOut` |
| 5600 → | "Scroll" cue breathes on a 2400 ms loop (opacity 0.5 → 1, y 0 → 6), hidden after the first scroll | `fabric` |

**How the writing works for any name:** the name is never split into spans, since splitting breaks Pinyon's joins, Arabic joining, Devanagari conjuncts and Tamil clusters.
Grapheme boundaries come from `Intl.Segmenter` and their x-positions from `Range.getClientRects`. Those positions become keyframes for a `mask-image` gradient's position, so the per-letter rhythm comes from the measured letters, whatever the name is.
Direction follows `dir`, so Arabic names write right → left. The total duration scales with the letter count, clamped to 850–1300 ms per name (first build: 600–1100 ms, which made a five-letter name rush). Positions are re-measured after `document.fonts.ready` and on language change.

**Tap to names done: about 5.1 s** (reference: about 7.0 s).

### Measured (step 4 build, 390×844 mobile emulation, headless Chromium, ms from tap)
| Beat | Planned | Normal | CPU 4× |
|---|---|---|---|
| Visible press | 0–80 | same frame (CSS `:active`) | same frame |
| Latch release (doors ≥ 2px apart) | ≤ 100 | 75 | 36 |
| Doors visibly moving (> 1°) | ~250 | 242 | 217 |
| Doors ≥ 104° | ~1550 | 1542 | 1502 |
| Gate gone | 2050 | 2076 | 2059 |
| Scroll unlocks | 2900 | 2895 | 2944 |
| Name 1 written | 4150 | 4176 | 4151 |
| Name 2 written | 5100 | 5126 | 5095 |
| Scroll cue fully in | ~6300 | 6342 | 6308 |
| Frame rate (tap → +6 s) | 60 fps | 60, worst 20 ms | 55, worst 138 ms, 3 frames > 50 ms |

The gate is ready 659 ms after navigation at normal speed and 2905 ms at 4×. Before that the preloader covers it, so the seal never shows a dead state.
Reduced motion: the gate fades out by 398 ms, the names are there at once, and labels and parents are in by 739 ms.
History: step 3 measured the doors at 590 ms (`power3`), and step 4's first build at 372 ms (GSAP's `power2` is cubic). The new gate scene first ran at 49 fps until `will-change` went on the scaled gate.

**Scroll-out (0 → 100svh):** layers parallax at front 1.3×, mid 1.0×, back 0.6×. Strands drift off. Names stay put (no text parallax) and fade out at the end.
*Reduced:* everything is visible at once.

---

## The day (scroll-driven)

| # | Scene | Length | Light | Job |
|---|---|---|---|---|
| 4 | Personal welcome | 100svh | dawn | belonging |
| 5 | Our Story (pinned) | 400svh pinned | dawn → day | connection |
| 6 | Save the Date | 120svh | afternoon | surprise |
| 7 | Countdown | 80svh | afternoon | excitement |
| 8 | Celebrations | ~5 × 70svh | golden (each card has its own accent) | clarity |
| 9 | Venue | 100svh | golden → dusk | confidence |
| 10 | Travel, Stay & FAQ | 150svh | dusk | ease |
| 11 | Blessings | 80svh | dusk → twilight | warmth |
| 12 | RSVP | 180svh | twilight | commitment |
| 13 | Finale | 150svh | night | lingering joy |

**Garden growth, all the way down:** each scene owns a vine segment in both gutters. Its stroke draws with scrub as the scene passes (DrawSVG 0 → 100%, `scrub: 1`).
At each scene's midpoint 1–2 blooms open: scale 0.6 → 1, rotate −10° → 0, `light`, once.
The sky crossfades between stops across the last 30% of each scene. Text tokens don't move with scroll: each section carries its own stop's tokens through `data-stop` (static CSS).
The first build swapped tokens on the root, which restyled all ~700 elements on every frame of the 1.2 s transition and dropped the story entry to 43 fps at 4× CPU.

### 4 · Personal welcome (built)
- The greeting reads "Dear **Sharma Family**, you're part of our story. Come walk through the day with us." as one display paragraph.
  - The name comes from `?to=`, or from the guest page's CSV row. It's set in optical italic inside a `<bdi>`.
  - A gold underline writes itself under the name (600 ms, `ink`, once, when the name reaches 60% of the viewport). It mirrors in RTL.
- The words light up from 0.15 to 1 opacity, scrubbed from the scene's top at 72% of the viewport to its bottom at 55%.
- Words are split in React by spaces, which works in every supported language, so no SplitText plugin is needed. Arabic words stay whole, so joining is intact.
- Fallback with no `?to`: "Dear friends and family, …". The `to` value is text only and ≤ 60 chars.
- *Reduced:* the full text is shown at once, with the underline drawn.

### 5 · Our Story (built)
- 4 chapters from content. The section pins for `(n − 1) × 100svh` (measured pin spacer: 3376px at 844px tall) and the track travels sideways, one screen of scroll per chapter.
- **Everything is keyed to the pin's progress**, not to element positions: chapter *i* is centred at *i* / (*n* − 1). So RTL simply travels the other way: chapters enter from the left and the thread fills from the right.
- Depth: the photo drifts ±6% inside its frame (it reads as deeper), and the keepsake (library card, ticket stub, pressed marigold, rings) drifts ±60px (nearer).
- When a chapter is ~2/3 of the way in, its date label fades in, its title writes itself with the names' baseline-mask technique (titles that wrap get one smooth sweep), and its caption rises.
  These reveal timelines are prebuilt once the fonts load, so nothing measures layout mid-scroll.
- Progress: a red thread with four knots along the bottom. The line scales with progress, and each knot fills gold as its chapter arrives.
- Webview safety: `ignoreMobileResize`, `svh`, `anticipatePin`. Moving parts get `will-change` only while the story is pinned. **Still needs your phone and WhatsApp test.**
- *Reduced:* no pin. Polaroids stack vertically with all text visible.

### 6 · Save the Date (built)
- A letterpress card under gold foil (gradient, sparkle, embossed monogram, hairline border), drawn on canvas once the fonts are in. Under the foil are the weekday, the date and the city, all from the main event.
- Pointer scratching (mouse, touch, pen), 28px brush, `touch-action: none` on the card only.
  Coverage is marked on a 24×24 grid straight from the brush path, which is cheaper than reading pixels back.
- **At 60%:** confetti bursts at the card. canvas-confetti (4KB) is imported only now; 80 particles, 40 on low tier, none under reduced motion. Then `vibrate(30)`; the foil fades (400 ms); the date settles (1.04 → 1, `play`); the hint and Reveal fade; the buttons rise in with an 80 ms stagger.
  - **Add to Google Calendar** links the main event.
  - **Download .ics** includes every event this guest is invited to, in UTC (`…Z`), with RFC 5545 escaping and 75-octet folding (tested with Hindi text).
- The **Reveal the date** text button runs the same sequence, and moves focus to the first button when triggered from the keyboard.
- *Reduced:* the foil fades, no settle, no confetti.

### 7 · Countdown (built)
- Days, hours, minutes and seconds to the main event (ISO time with offset, so no timezone maths). Split-flap cards: the old top half folds down (280 ms, `power2.in`), then the new bottom half folds in (280 ms, `power2.out`). A card flips **only when its own digit changes**.
- The clock ticks only while the scene is on screen and the tab is visible, landing just after each second. The first sync from the server's 00s doesn't flip every card.
- Days grow to 3 digits when needed, and card width adapts so 9 digits still fit 390px. Numbers read left to right in every language.
- Screen readers get a polite summary that changes once a minute ("81 days, 20 hours and 16 minutes to go"). After the date: "Today we celebrate", then "Thank you for celebrating with us".
- *Reduced:* digits change in place.

### Measured, scenes 4–7 (390×844 mobile emulation, scripted scroll; frame rate per segment)
| Segment | Normal | CPU 4× | Reduced motion |
|---|---|---|---|
| Welcome (0.9 screen in 2.5 s) | 60 fps, worst 19 ms | 54 fps, worst 36 ms | 60 fps |
| Story (entry + 3 chapters in 7.2 s) | 60 fps, worst 19 ms | 56 fps, worst 36 ms | 60 fps |
| Countdown (scroll in + 2.5 s of flips) | 60 fps, worst 18 ms | 60 fps, worst 28 ms | 60 fps |
| Scratch → foil gone / buttons in | 311 / 744 ms after the 60% mark | 203 / 636 ms | 313 / 746 ms |

### 8 · The Celebrations
- One card per event, in date order. Each card shows its glyph, name, date, time and venue at a glance, so 0 taps are needed for the basics.
- Entrance, once per card: it lands like a card placed on a table (y 40 → 0, rotate −1.5° → 0, opacity, 700 ms `settle`). Its accent foil rule draws.
- The local tint blends into the golden-hour sky. Within the stop, the sky warms slightly with each card.
- **Tap a card (tap 1)** and it expands (GSAP Flip) into a sheet: full venue, dress code (3 swatches + one line), notes, **Open in Google Maps** (tap 2), and "Add this event" (single-event .ics).
  Close with Esc, the close button or a scrim tap. Focus is trapped and returns to the card.
- *Reduced:* cards are static and the sheet crossfades.

### 9 · Venue
- An illustrated map card (SVG: lake, old city, roads, three landmarks, all placeholder art). The route from the airport to the venue draws as the scene scrolls (DrawSVG, scrub), with a small marker riding it (MotionPath).
- **Open in Google Maps** uses `https://www.google.com/maps/search/?api=1&query={lat},{lng}`. **Show live map** swaps the illustration for the iframe on tap only.
- *Reduced:* the route is fully drawn and the marker sits at the venue.

### 10 · Travel, Stay & FAQ
- Three calm rows (Stay, Getting there with shuttle times, Parking), each with a line icon, two lines of text and an optional link.
- FAQ: native `<details>/<summary>` (kids? plus-ones? photography? what to wear? weather?). Content fades in over 200 ms. Height is never animated.
- No hero motion here on purpose. This is the breather scene. Light: dusk.

### 11 · Blessings
- Two or three gracious lines ("Your presence is the gift…"), an optional registry or UPI slot (hidden if empty in content), and 3 seed blessings in script-free italic.
- Hero motion: a single diya flame flickers (CSS, paused off-screen).

### 12 · RSVP
- Fields: name, attending (a checkbox chip per event, from content), guest count (number input with − and + buttons), dietary needs (chips + text), message. Errors appear inline under each field.
- **On submit**, after validation passes and while the request is in flight:

| t (ms) | What |
|---|---|
| 0 → 300 | The long form crossfades into a compact **letter card** (name + chosen events). Folding a tall form would look wrong. |
| 300 → 1000 | The letter folds in thirds: bottom panel rotateX −180° then top panel +180° (`heavy`) |
| 1000 → 1400 | It slides down into an envelope. The flap closes (rotateX, 300 ms). |
| 1400 → 1650 | **Wax seal stamps**: scale 1.6 → 1, `power4.in`, with a 2px shake and SFX `stamp` |
| — | **Only after a 2xx response:** the envelope flies off (x 120vw, y −40vh, rotate 12°, 900 ms `power2.in`). Then: "Received with love, {name}." |
| error | The envelope unfolds back to the form with the values kept and an error message ("Couldn't send. Try again."). Success is never faked. |

- Adapter: `rsvp.kind = 'sheets' | 'formspree' | 'mock'` in content. `mock` saves to localStorage so the demo works offline.
- *Reduced:* the form crossfades into the confirmation.

### 13 · Finale · night
- 10–18 lanterns rise on canvas (8–14 s each, slight sway, warm glow sprites; half on the low tier). A soft firework blooms at most every 3 s with 40 sparks. All of it pauses off-screen or when the tab is hidden.
- "We can't wait to celebrate with you." in display type, the monogram in foil (one sweep), and **Share** (`navigator.share` with title, text and URL; fallback `https://wa.me/?text=…`).
- The vines here are fully grown and every bloom is open. This is the payoff of the garden arc.
- *Reduced:* a static night sky with a few lanterns at rest.

---

## Persistent UI
| Element | Behaviour |
|---|---|
| Music toggle (top end corner) | Appears after the gate opens. Fades via GainNode over 800 ms and never cuts abruptly. Remembers its state for the session. |
| Language switcher (top start corner) | EN, हिन्दी, தமிழ், العربية. Sets `lang` and `dir` on `<html>`. Loads the language's font on demand. RTL mirrors the layout and the story direction. |
| RSVP pill (bottom centre) | Appears after Scene 8 passes, hides inside Scene 12 itself. Respects safe-area insets. |
| Skip intro | Visible on the gate, jumps to Scene 3 in its end state |

## Per-guest pages (approved, built in step 2)
- `content/guests.csv` has the columns `slug,name,share_title,events,lang`.
  - `name` is used in the greeting.
  - `share_title` is the link-preview title, written out in full ("For the Sharma Family"). An empty value falls back to `name`; there are no heuristics.
  - `events` is `all` or keys joined with `|`.
  - `lang` is optional and sets the page's starting language.
- The build generates `/to/{slug}/` for every row, each with its own OG title (`{share_title} · Aarav & Meera · February 2027`). The OG image is `/og/{slug}.jpg` once `teaser/` has rendered it (step 5), and until then the generic `/og/default.jpg` (monogram on parchment, 1200×630, 66KB).
- A guest page shows only the events that guest is invited to, everywhere: celebrations, RSVP checkboxes and the calendar files. Bad rows (unknown event, duplicate slug, bad language) fail the build.
- The main page keeps `?to=Name` for the greeting and shows every event. `?lang=xx` works on any page.
- Every page is `noindex`, because these are private invitations.

Remotion: the free licence covers this demo (individual use).
