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

### 3 · Names · *joy* · light `dawn` (the richest screen; rebuilt in the names pass)
**The frame:** the names sit in a carved sandstone jharokha in the gate's stone, lit by dawn (`components/art/names.tsx`): a small chhatri dome, a chhajja eave with dentils, a cusped ogee opening with a beaded moulding and spandrel rosettes, carved pilasters, a sill on five corbels. The opening holds a pale wash of dawn, so the foil names read (checked ≥ 3:1). Four marigold strands hang from the eave and sway a little. Below the sill, the parents' lines sit on a small embossed ivory plaque with two brass rivets.
**Depth:** distant chhatris on the arches (back), the mandap (mid), the flower corners (front). They drift with device tilt on phones (`deviceorientation`; iOS permission is asked inside the gate tap) and with the mouse on desktop: back ±8px, mid ±14px, front ±26px, eased (quickTo, 0.9 s). The names never move. Where tilt is refused or missing, the scroll parallax (back 0.4×, front −0.3×) is the depth.
**Ambient life:** marigold and rose petals drift (14, 6 on the low tier); dust motes rise through the dawn shafts (10, 5 low); six diyas flicker on the mandap steps (halos still on the low tier). All of it runs only while the stage is on screen.

| t (ms) | What | Ease |
|---|---|---|
| 1400 | The stage wakes: diyas, motes, rays and the strands' sway start | — |
| 2900 | Scroll unlocks; the scroll-out triggers are built in the same beat | — |
| 3000 → 3600 | "We're getting married" (label style) rises 8px and fades in | `settle` |
| 3300 → 4150 | **Aarav** writes: a soft mask travels along the baseline in writing direction, ~110 ms per letter (scaled by letter width) plus a 40 ms pause at each join. A gold nib glint rides the mask edge and the foil fill is already in place. | `ink` per letter |
| 4000 → 4900 | A gold paisley flourish draws itself around the joiner; its dots appear at 4600 | `ink` |
| 4100 → 4400 | The joiner (`&`, or `و` in Arabic) fades in | `settle` |
| 4200 → 5100 | **Meera** writes | `ink` per letter |
| 4700 → 5300 | The parents' plaque rises 8px and fades in | `settle` |
| 4750 → 5550 | The filigree divider under the names draws from both ends; its lotus bud appears at 5200 | `ink` |
| **5100 → 6500** | **Payoff:** one shimmer sweeps across both names (900 ms, 120 ms apart), the window strands throw a small petal burst (5 each, 2 low), the light lifts (sun glow 0.8 → 1 and scale 1.06, a warm wash fades up) | `power2` |
| 5600 → | "Scroll" cue breathes on a 2400 ms loop, hidden after the first scroll | `fabric` |
| 6000 → 13000 | One pair of rose-ringed parakeets crosses the sky above the window, once (mirrored in RTL), wings flapping | linear |

**How the writing works for any name:** the name is never split into spans, since splitting breaks Pinyon's joins, Arabic joining, Devanagari conjuncts and Tamil clusters.
Grapheme boundaries come from `Intl.Segmenter` and their x-positions from `Range.getClientRects`. Those positions become keyframes for a `mask-image` gradient's position, so the per-letter rhythm comes from the measured letters, whatever the name is.
Direction follows `dir`, so Arabic names write right → left. The total duration scales with the letter count, clamped to 850–1300 ms per name (first build: 600–1100 ms, which made a five-letter name rush). Positions are re-measured after `document.fonts.ready` and on language change.

**Tap to names done: about 5.1 s** (reference: about 7.0 s).
*Reduced:* everything is drawn and visible at once: the flourish, filigree and plaque are there, no petals, motes, birds, sway, flicker or tilt.

### Measured, names pass (390×844 mobile emulation, headless Chromium on this machine, fps / worst frame)
| Segment | Normal | CPU 4× (high tier) | CPU 4× (low tier) | Previous build, CPU 4× |
|---|---|---|---|---|
| Gate (tap → 2.1 s) | 60 / 33 ms | 39 / 150 ms | 42 / 83 ms | 32–34 / 200 ms |
| Curtain (2.1 → 3.3 s) | 60 / 17 ms | 34–35 / 67 ms | 39 / 84 ms | 34–36 / 83 ms |
| Names writing (3.3 → 6.5 s) | 60 / 17 ms | 30–36 / 100–167 ms | 38 / 133 ms | 23 / 617 ms |
| Payoff + birds (6.5 → 9.5 s) | 60 / 17 ms | 38–40 / 67–83 ms | 46 / 50 ms | 37–38 / 83 ms |
| Idle on the names | 60 / 17 ms | 41–43 / 50 ms | 44 / 50 ms | 28–36 / 67 ms |
| First scroll (700px in 1.6 s) | 60 / 17 ms | 24–27 / 83 ms | 32 / 67 ms | 17–19 / 100 ms |

The 4× target of 60 fps is not met on this machine: the previous, plainer names screen also measures 23–38 fps here today (it measured 55 in step 4, when this machine was faster). The new scene is level or better in every segment. Two fixes made the difference: off-screen sections no longer paint (`content-visibility: auto`), and the scroll unlock no longer runs a full ScrollTrigger refresh on touch devices (that was the 617 ms frame).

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
- 4 chapters from content. The scroll distance is **exactly the horizontal travel** (1 scroll px per px moved, no dead scroll): 1,170px on a 390px phone and 1,560px on desktop.
  On desktop the panels are 520px, so the active chapter rests centred with its neighbours fully in view.
- **Everything is keyed to the pin's progress**, not to element positions: chapter *i* is centred at *i* / (*n* − 1). So RTL simply travels the other way: chapters enter from the left and the thread fills from the right.
- Depth: the photo drifts ±6% inside its frame (it reads as deeper), and the keepsake (library card, ticket stub, pressed marigold, rings) drifts ±60px (nearer).
- When a chapter is ~2/3 of the way in, its date label fades in, its title writes itself with the names' baseline-mask technique (titles that wrap get one smooth sweep), and its caption rises.
  These reveal timelines are prebuilt once the fonts load, so nothing measures layout mid-scroll.
- Progress: a red thread with four knots along the bottom. The line scales with progress, and each knot fills gold as its chapter arrives.
- **Snapping (step 4b):** when scrolling stops, the pin settles on the nearest chapter (`snap: 1/(n−1)`, not directional, no inertia, 0.25–0.6 s). It never rests between two half-visible polaroids. Verified at 375×812 (stopping at 1.4 / 1.65 / 2.3 / 0.45 chapters settles on 1 / 2 / 2 / 0) and on desktop with Lenis.
- Captions are exactly as wide as their polaroid, so text never runs off-screen mid-travel. Save the Date starts near the top, so there's no dead half-screen under the dots.
- Webview safety: `ignoreMobileResize`, `svh`, `anticipatePin`. Moving parts get `will-change` only while the story is pinned. **Still needs your phone and WhatsApp test.**
- *Reduced:* no pin. Polaroids stack vertically with all text visible.

### 6 · Save the Date (built; redesigned in the closing design pass)
- A heavy ivory card in a carved sandstone frame like the gate (jaali relief, gold-inlaid bevel, carved rosettes), a marigold swag with end tassels across the top.
- The foil is painted on canvas once the fonts are in: a brushed metallic gradient, an embossed jaali (light edge up-left, shadow down-right), a highlight and a double hairline. The embossed medallion + "A · M" and a sheen that sweeps every 4.6 s (only while on screen) are separate layers; both fade on the first stroke.
- Under it, a letterpress date: weekday label, the day in large display, the month in italic display, year · city small. All from the main event.
- Pointer scratching (mouse, touch, pen), 28px brush, `touch-action: none` on the card only; coverage on a 24×24 grid from the brush path.
- **At 60%:** marigold and rose petals burst from the card (canvas-confetti with `shapeFromPath` petals, imported only now; 80 petals, 40 on low tier, none under reduced motion), `vibrate(30)`, the foil fades (400 ms), the date settles (1.04 → 1, `play`).
- **Reveal the date** runs the same sequence and moves keyboard focus to the date.
- *Reduced:* the foil fades, no settle, no petals, no sheen.

### 7 · Countdown (built; redesigned in the closing design pass)
- A carved wooden departure board under the card arch, sized in `cqw` (panel 100 × 74): a carved jaali in the arch, a brass destination plate (main event · city), brass-bezelled ivory split-flap tiles with hinge pins and brass label plates on a dark board, a sill with two diyas.
- Flips as before: the old top half folds down (280 ms, `power2.in`), the new bottom half folds in (280 ms, `power2.out`); a card flips only when its own digit changes; the clock ticks only while on screen and the tab is visible.
- **Progress arc:** a gold line up the left side, over the arch, down the right, filled from `saveTheDate.sentOn` to the day (2 s ease the first time the panel is seen).
- **The line under it** changes with the days left: ≥ 60 "Plenty of time to plan your outfits." · ≥ 30 "The marigolds are on order." · ≥ 8 "Only a few weeks now. Time to pack!" · ≥ 2 "Just a few sleeps to go." · else "Almost time. See you very soon!" (all four languages, TRANSLATIONS.md).
- Diyas flicker (CSS transform/opacity) only while on screen. Screen readers get the once-a-minute summary. After the date: "Today we celebrate", then "Thank you for celebrating with us", on the board.
- *Reduced:* digits change in place, diyas still, the arc is drawn without easing.

### Measured, scenes 4–7 (390×844 mobile emulation, scripted scroll; frame rate per segment)
| Segment | Normal | CPU 4× | Reduced motion |
|---|---|---|---|
| Welcome (0.9 screen in 2.5 s) | 60 fps, worst 19 ms | 54 fps, worst 36 ms | 60 fps |
| Story (entry + 3 chapters in 7.2 s) | 60 fps, worst 19 ms | 56 fps, worst 36 ms | 60 fps |
| Countdown (scroll in + 2.5 s of flips) | 60 fps, worst 18 ms | 60 fps, worst 28 ms | 60 fps |
| Scratch → foil gone / buttons in | 311 / 744 ms after the 60% mark | 203 / 636 ms | 313 / 746 ms |

### 8 · The Celebrations (built in the card design pass: direction A "Jharokha letterpress" + chosen B elements)
- One printed card per event the guest is invited to, in date order, everything readable with 0 taps: foil date seal, name, time range, venue + address, dress code as fabric swatches + one line.
- The card: an ogee jharokha arch with a kalash finial, a double gold rule, paisley corners, the event's paper, motif pattern (14%), emblem (10%) and a border band inside each side rule. Posies spill over three edges, mirrored on alternate cards.
  - Mehendi: henna green; bandhani + mandala motif, henna-vine band, shisha mirrors that glint.
  - Haldi: warm yellow paper, suns and marigold rosettes, a turmeric splash, a marigold-chain band.
  - Sangeet: magenta; bandhani + paisley, a band of shisha mirrors, glints.
  - Wedding: regal red with gold zari brocade, a mandap emblem, a temple (kangura) border.
  - Reception: midnight and champagne, stars and a lantern, a fine gold star-line, twinkling stars.
- Reveal, once per card at 80% of the viewport: the frame draws down from the apex (clip-path, 1.3 s), the motif prints in, the posies bloom (`back.out`, staggered), a foil sheen crosses the paper. Glints run only while the card is on screen (CSS opacity/scale).
- The tap-to-expand sheet is dropped: with everything on the card it would only repeat it. Maps live in scene 9.
- *Reduced:* drawn and still; no glints.

### 9 · Venue (built in the closing design pass)
- An ivory map card (double gold rule, paisley corners) with an illustrated placeholder map: hills, the lake with its island palace, the old city, roads, a compass and the airport.
- The route from the airport draws as the map scrolls through (strokeDashoffset, scrub 0.6) and the venue's chhatri pin lands at its end (`back.out`).
- Venue name and address, then **Open in Google Maps** (`https://www.google.com/maps/search/?api=1&query={lat},{lng}`, 50px tall). The live-map iframe is left out: the link does the job without a third-party embed.
- *Reduced:* the route is drawn and the pin is in place.

### 10 · Travel, Stay & FAQ (built)
- **Getting there:** the shuttle as an ivory boarding pass: gold rule, *Boarding pass* in the names' script face, from → to on a dotted route, dates, hours, pickup point, and a perforated stub (notches, dashed tear line, faint jaali) with who it admits and a barcode. The Udaipur postage stamp is pinned to the corner. Fields come from `travel.shuttle`.
- **Stay:** a brass key tag (engraved hotel name, booking code, "rooms held until…") on a ring with an old lotus-bow key; then the stay note and parking.
- Paisley dividers between the blocks.
- **FAQ:** a printed panel with a double gold rule; rows divided by a garland cord; a lotus bud blooms open on the open row. Buttons with `aria-expanded`, at least 64px tall. The answer unfolds with `grid-template-rows` (0.45 s, on tap only); closed answers are `inert`; ScrollTrigger re-measures once the unfold settles.
- Reveal, once: the stamp lands, the key tag swings (elastic), the posies bloom. Light: dusk; text outside the paper keeps its flip halo.
- *Reduced:* still; the FAQ snaps open.

### 11 · Blessings (built in the closing design pass)
- A red-and-gold shagun envelope with gota-patti trim and the gate's wax seal. Once, at 72% of the viewport: the seal lifts (350 ms), the flap opens (rotateX 0 → 180°, 800 ms, behind the card past 90°), the card rises out (yPercent 88 → 0, 1.1 s).
- The card: the intro message framed by a jasmine strand, the monogram. Below: a brass kalash between two flickering diyas, then the three seed blessings in italic.
- The registry slot stays hidden while `registryUrl` is empty.
- *Reduced:* the envelope is open and the card out; diyas still.

### 12 · RSVP (built in the closing design pass)
- An ivory card with jaali corners. Fields: name (prefilled from the guest page or `?to=`), reply (Joyfully accepts / Regretfully declines), then if accepting: a chip per invited event (all on by default), guests including you (− / + brass buttons, 1–`rsvp.maxParty`), dietary chips (`rsvp.diets`) + free text; a note on ruled lines; **Seal & send**. Letterpress lines, never default boxes; every target ≥ 44px.
- Errors appear inline under each field (`aria-invalid`, `aria-describedby`), focus moves to the first one, and each clears as soon as its field is edited.
- **On submit**, while the request is in flight (lib/rsvp.ts):

| t (ms) | What |
|---|---|
| 0 → 300 | The form fades; a compact letter card (name, reply, events × party) appears in a stage that sticks in view over it |
| 300 → 1000 | The letter folds in thirds: bottom panel up, then top panel down (3D, paper backs) |
| 1000 → 1400 | It drops into the envelope |
| 1400 → 1700 | The flap closes (over the pocket past 90°) |
| 1620 → 1870 | The wax seal stamps (scale 1.6 → 1, `power4.in`), then a 2px shake |
| after a confirmed send | The envelope flies off (x 120vw, y −40vh, rotate 12°, 900 ms `power2.in`; mirrored in RTL), then "Received with love, {name}." gets focus |
| on failure | The fold reverses back to the form, values kept; "Couldn't send. Try again." gets focus |

- Adapter: `rsvp.kind = 'mock' | 'sheets' | 'formspree'`; `mock` saves to localStorage, so the demo works offline. Success is never faked: a blocked localStorage or a non-2xx reply is a failure.
- *Reduced:* no fold; the form stays put (inert, "Sealing your reply…" announced) and is replaced by the confirmation, or comes back with the error.

### 13 · Finale (built in the closing design pass)
- Sky lanterns rise on one canvas across the whole section: 14 (7 on the low tier), each with its own depth (size, speed 8–12 s, brightness) and sway, a fixed scatter so every load looks composed. The canvas runs only while on screen and the tab is visible.
- The closing line hangs under a toran with a marigold ladi down each side, the monogram in foil below, then **Share the invitation** (`navigator.share` with the main page URL, never the guest's own link; fallback `https://wa.me/?text=…`).
- The fireworks from the first plan are left out: the lanterns carry the ending.
- *Reduced:* one still frame of lanterns.

---

## Persistent UI
| Element | Behaviour |
|---|---|
| Music toggle (top end corner) | Appears after the gate opens. Fades via GainNode over 800 ms and never cuts abruptly. Remembers its state for the session. |
| Language switcher (top start corner) | EN, हिन्दी, தமிழ், العربية. Sets `lang` and `dir` on `<html>`. Loads the language's font on demand. RTL mirrors the layout and the story direction. |
| RSVP pill (bottom centre) | Appears after Scene 8 passes, hides inside Scene 12 itself. Respects safe-area insets. |
| Skip intro | Visible on the gate, jumps to Scene 3 in its end state |

## Per-guest pages (approved, built in step 2)
- `content/guests.csv` has the columns `slug,display_name,display_name_local,share_title,events,lang`.
  - `display_name` is used in the greeting when the page isn't in the guest's language.
  - `display_name_local` is the name in the guest's own script ("शर्मा परिवार"), used in localised text (the welcome and its underline) when the page is in their `lang`. The build fails if it isn't written in that language's script. The names are listed in TRANSLATIONS.md for review.
  - `share_title` is the link-preview title, written out in full ("For the Sharma Family"). An empty value falls back to `display_name`; there are no heuristics.
  - `events` is `all` or keys joined with `|`.
  - `lang` is optional and sets the page's starting language.
- The build generates `/to/{slug}/` for every row, each with its own OG title (`{share_title} · Aarav & Meera · February 2027`). The OG image is `/og/{slug}.jpg` once `teaser/` has rendered it (step 5), and until then the generic `/og/default.jpg` (monogram on parchment, 1200×630, 66KB).
- A guest page shows only the events that guest is invited to, everywhere: celebrations, RSVP checkboxes and the calendar files. Bad rows (unknown event, duplicate slug, bad language) fail the build.
- The main page keeps `?to=Name` for the greeting and shows every event. `?lang=xx` works on any page.
- Every page is `noindex`, because these are private invitations.

Remotion: the free licence covers this demo (individual use).
