# DESIGN.md — "Kept for Two"

The design system for the invitation. Content lives in `content/wedding.ts`. This file covers how the invitation looks, moves and behaves.

## 1. Idea

**The scroll is the wedding day.** A guest walks through a carved garden gate at dawn, and the page's light moves with them:
Haldi gold, then midday ivory, golden hour for the ceremony, rose dusk, and finally a night of lanterns. The garden grows along the edges as they go.
Every scene has one emotional job, one hero motion and one interaction (see `STORYBOARD.md`).

The tone is heirloom, not kitsch: think letterpress card stock, real gold-foil highlights, marigold and jasmine strands, and carved wood.
It's Indian, kept modern by being restrained: one ornament per screen, never a border on every edge.

## 2. Decisions that change the brief

| Brief said | We do | Why |
|---|---|---|
| Fabric curtains after the doors | **A curtain of marigold and jasmine strands** (a *ladi*, as at a mandap entrance). It parts from the centre in a staggered wave and sways as it settles. | A garden gate opening onto drapes mixes metaphors, and cream drapes are the reference's signature. Strands are culturally specific, a different material from the gate, and cheap to animate: each strand is one transformed element. |
| Wax seal "cracks" | A vermilion wax seal on a red-and-gold **mauli thread** tied around the two gate rings. Tap: the seal splits, the thread slackens and drops, the gate swings inward. | It keeps the ritual, gives the break a physical cause, and doesn't copy the reference's split medallion. |
| Names write themselves via SVG path draw | **Per-letter baseline wipe** (approved): the name stays one unsplit text node. Letter boundaries are measured with `Intl.Segmenter` + `Range.getClientRects`, and a soft-edged mask travels along the baseline in writing direction, crossing each letter on its own beat with a tiny pause at each join. A gold nib glint rides the mask edge. | Path-drawing needs hand-made paths for every couple, which breaks the "swap one file" goal. Not splitting into spans keeps script ligatures and shaping intact (Pinyon's joins, Arabic joining, Devanagari conjuncts, Tamil clusters), so it works for any name in any language. RTL names wipe right → left. |
| Light arc via CSS custom properties driven by scroll progress | **Hybrid**: the sky is two fixed layers (current stop + next stop) with the top layer's `opacity` following scroll across each boundary (compositor-only, continuous; a stack of 7 full-screen layers would cost ~80MB of GPU memory on a 3× phone). Colour tokens are **static per scene**: each section carries its stop's tokens via `data-stop`, so scrolling never restyles anything. *(Step 4: an earlier root-level token swap with transitions recalculated all ~700 elements per frame for 1.2 s, and the story entry fell to 43 fps at 4× CPU.)* | Rewriting `:root` variables every scroll frame recalculates styles for the whole document, which janks mid-range Android. Per-scene tokens also let us *guarantee* text contrast at each stop instead of passing through unreadable in-between states. |
| Cormorant Garamond | **Fraunces** (variable: opsz, wght, SOFT) for headings, body and labels, plus **Pinyon Script for the couple's names only** (approved) | Cormorant's hairlines vanish at body sizes on phone screens and textured paper, and it's the default face of nearly every wedding template. Fraunces' optical-size axis gives one family soft, inky display cuts *and* sturdy 17px text. |
| Motion (Framer Motion) for micro-interactions | **Dropped.** GSAP for anything timed, CSS transitions for hover and press. | Two animation runtimes means about 35KB extra plus a rule to keep them off each other's elements. Nothing in the storyboard needs Motion. |
| Howler for audio | **Dropped.** A single `<audio>` element routed through a Web Audio `GainNode` for fades (about 25 lines). | iOS ignores `audio.volume`, so fades need a GainNode either way. The gate tap already provides the unlock gesture. |
| Blessing message wall | **Cut from v1.** Blessings come from the RSVP "message" field. Seed lines are in content. | A shared wall needs moderation and a backend, and a static export has neither. |

## 3. Colour

### Base palette (from the brief)

| Token | Hex | Role |
|---|---|---|
| `--parchment` | `#F3EBDD` | Card stock and default ground |
| `--moss` | `#3E4A36` | Primary text on light grounds (7.9:1 on parchment) |
| `--sage` | `#7C8B6F` | Leaves, vines, large display only (3.1:1, too low for body text) |
| `--gold` | `#B89B5E` | Foil, ornaments, rules. **Never text on light grounds** (2.25:1). On night grounds it reads fine (6.5:1). |
| `--blush` | `#D9A5A0` | Blooms, petals, fills. Never text (1.8:1). |

### Derived, text-safe

| Token | Hex | On parchment | Use |
|---|---|---|---|
| `--ink` | `#2A2F25` | 11.6:1 | Body text |
| `--gold-ink` | `#7A5F2A` | 5.1:1 | Gold-coloured labels and links on light grounds |
| `--sage-ink` | `#566349` | 5.4:1 | Secondary text |
| `--rose-ink` | `#9A4F49` | 4.9:1 | Accents in text |
| `--champagne` | `#E8D9B5` | 12.3:1 on night | Text on night grounds |

**Rule:** body text never sits directly on a gradient sky in light scenes. It sits on a parchment card or on a ground the scene's tokens are known to pass.
Each stop declares its own `--fg`/`--fg-muted`/`--accent` (plus a decorative `--glow` for the stage's sun and rays), applied by the section's `data-stop`, and each pair is checked at ≥ 4.5:1 (≥ 3:1 for text ≥ 24px).

### Light arc

**Source of truth: [lib/theme.ts](lib/theme.ts).** It generates the CSS variables and feeds `npm run check`, so this table carries no hex values that could drift.

| Stop | Scenes | Sky | Text |
|---|---|---|---|
| `predawn` | 0–1 (gate overlay only) | blue-grey night | champagne |
| `dawn` | 2–4 | Haldi gold → parchment | moss |
| `day` | 5 | pale sage-ivory | ink |
| `afternoon` | 6–7 | warm blush | ink |
| `golden` | 8 | amber, deepest at mid-screen | ink |
| `dusk` | 9–10 | light rose-terracotta | ink |
| `twilight` | 11–12 | deep teal-moss | champagne |
| `night` | 13 | midnight | champagne |

**How it's guaranteed (`npm run check`):** every stop's `fg`, `fgMuted` and `accent` reach ≥ 4.5:1 against **all three** of its sky colours (text can sit anywhere in the viewport). Each scene's text is also checked against its neighbour's sky, since text is on screen during a crossfade. The tightest pair is 4.67:1.
The one polarity flip (dusk → twilight, dark text → light text) can't pass both ways, so **text in the sections either side of it carries a soft halo of its own background** (`scrim` in lib/theme.ts, applied by `data-scrim`).
`npm run check` verifies the haloed text against the other side's sky (lowest 4.84:1). There's no blank spacer: the earlier 40svh "horizon" was removed in the spacing pass.
These ratios depend only on colour, so they hold for every script. Stroke weight per script is handled in §4.

The first draft had a dark dusk (`#8C4A4A`). It failed with either text colour, so dusk is now a light rose and the flip moved to twilight. No violet or lavender anywhere.

### Event sub-palettes (`paletteKey` in content)

| Key | Paper (top → bottom) | Name / labels | Feels like |
|---|---|---|---|
| `mehendi` | `#F2F3DF → #E2E7C4` | henna `#3F4D1E` / `#3B4A1A` | crushed leaves, afternoon shade |
| `haldi` | `#FCF2D4 → #F6E2A6` | `#5E3A06` / `#6E4306` | morning sun, marigold |
| `sangeet` | `#FBE9EF → #F2D3DF` | magenta `#7C1C4B` / `#7E1E4A` | dancing at dusk |
| `wedding` | `#841D1D → #661313` | gold `#F3D892` / `#F0D596`, text `#F8EBD0` | red-gold zari, the vows |
| `reception` | `#1D2645 → #131A30` | champagne `#EFE3C4` / `#D9C089` | champagne under lanterns |

Every text role (body, muted, labels, name) is checked at ≥ 4.5:1 on both paper stops, plain and under the motif pattern at its 14% (`npm run check`). Accent, rule and motif colours are decorative only. The date seal is always ivory with dark ink.

## 4. Type

| Role | Face | Setting |
|---|---|---|
| Display (headings) | Fraunces, opsz 96–144, wght 360–420, SOFT 50 | Sentence case. Tight leading 1.05. Optical italic for the guest's name. |
| Body | Fraunces, opsz 14, wght 400 | **17px / 1.6** on phone, max 34ch on cards, `--ink` |
| Labels, dates, eyebrows | Fraunces, opsz 9, wght 560, uppercase, tracking 0.16em | 12–13px. The "small-caps" style without loading a third family. |
| Names only | **Pinyon Script** (Latin) · **Amita** (Devanagari) · **Kavivanar** (Tamil) · **Aref Ruqaa** (Arabic) | A calligraphic face per script, chosen side by side from Google Fonts (`shots/step4b-name-fonts.png`), with gold foil fill. Each script's face loads only with its language. Never used for body text, labels or buttons. |
| Hindi / Tamil / Arabic body | Noto Serif Devanagari / Noto Serif Tamil / **Amiri** | Loaded only when that language is on screen, `font-display: swap`. |

Scale on phone: 13 / 15 / 17 / 21 / 28 / 40 / 56 (names up to 64). Desktop keeps the phone scale inside the stage column, so nothing balloons.

**Loading.** All fonts are self-hosted via `next/font`. Only Fraunces and Pinyon are preloaded. The three language fonts are declared with `preload: false` and referenced only under `:lang(hi|ta|ar)`. Their `@font-face` rules carry a `unicode-range`, so the browser fetches one only when text in that script renders. No JS loader is involved.
Verified on the build: the English page fetches Fraunces + Pinyon only, and each guest page adds exactly its own language font.
The language switcher's native-script labels use `system-ui`, so opening the menu doesn't pull all three fonts.

**Stack order (gotcha found in testing).** next/font's metric-matched fallbacks are local system fonts (`Fraunces Fallback` = Times New Roman) with no `unicode-range`. Times New Roman has Arabic glyphs, so with the plain stack it caught Arabic text and Amiri never loaded.
Language stacks are therefore `bare Fraunces → language font → Fraunces fallback`. The bare family name is read from next/font at build time (`--ff-fraunces`, `--ff-script` in layout.tsx), not hard-coded.

**Per-script floors** (same colours, so the same contrast; these keep thin strokes legible):
- Devanagari and Tamil body 18px / 1.75. Arabic body 20px / 1.8, since Amiri sets small for its size.
- Labels in hi/ta/ar: no uppercase, no tracking, 14px / 600 (Arabic 16px).
- Arabic: `letter-spacing: 0` everywhere, because tracking breaks letter joining.
- hi/ta/ar: `font-synthesis: weight` only. Those scripts have no italic tradition, so there are no fake obliques. A Latin guest name inside keeps Fraunces' real italic.
- Tamil display headings step down one size for long words.
- The joiner between the names is a UI string: `&`, or `و` in Arabic.
- Guest names are wrapped in `<bdi>` so a Latin name can't scramble an RTL sentence.

## 5. Texture, foil, depth

- **Paper grain:** one 256px tileable transparent noise PNG (12KB) baked into the sky layers' backgrounds. It's static and never animated. It's deliberately not a `mix-blend-mode` overlay, which forced a full-screen re-blend on every frame the sky changed.
- **Letterpress:** debossed text = `text-shadow: 0 1px 0 rgb(255 255 255 / .5), 0 -1px 0 rgb(0 0 0 / .08)`. Cards get a 1px inner highlight and a single soft contact shadow tinted with the scene's shadow tint. One shadow per object, no shadow piles.
- **Gold foil:** a fixed 5-stop gradient (`#8A6A2E → #D9BF7A → #B89B5E → #F1E2B0 → #9C7C3E`) clipped to text or shape. A specular band (narrow white→transparent gradient) sweeps across once on reveal, then every ~9s while on screen. It's a `background-position` tween on one layer, so no WebGL is needed.
- **Depth:** parallax stages have 4–5 transparent layers: sky, back (arches/haveli), mid (mandap/fountain), front (strands, blooms), and particles. Depth comes from relative scale and speed, not blur. Blur is limited to the farthest layer at ≤ 2px and is static.

## 6. Ornament (all original SVG)

- **Gate:** carved double doors with a jaali lattice and lotus bosses, two brass rings, the mauli thread, the seal.
- **Seal:** vermilion wax with an irregular rim and an embossed monogram. It splits along a jagged path into two halves.
- **Monogram:** initials in Fraunces inside a hand-drawn ring of mango-leaf (*toran*) motifs. The ring is the stroke-drawn part.
- **Divider:** a hairline with a small marigold bud at the centre. It's the only repeating ornament, used once per scene at most.
- **Jharokha (names):** a carved sandstone window in the gate's stone lit by dawn: chhatri dome, chhajja eave with dentils, cusped ogee opening, carved pilasters (a lozenge chain tile), a corbelled sill, marigold strands from the eave. Under it a small embossed ivory plaque with brass rivets for the parents. Around the "&" a paisley flourish, under the names a filigree divider with a lotus bud; both draw themselves.
- **Birds:** a pair of rose-ringed parakeets (green, long tail, red beak). Doves were tried first and disappeared against the pale dawn sky.
- **Vines:** a sage stroke with leaf clusters. Blooms (marigold, jasmine, rose) are separate groups that scale open from 0.6 → 1 with a slight rotation.
- **Event emblems:** a sun mandala (haldi), a henna mandala (mehendi), a shisha medallion (sangeet), the mandap (wedding), a lantern among stars (reception). Line art behind the event name at 10%.

### 6b. The card system (design pass: direction A "Jharokha letterpress" with B elements)
Every card is a piece of a printed Indian wedding card, all in code (`components/art/ornaments.tsx` and `keepsakes.tsx`; `components/scenes/cards.css`, `scenes.css`, `closing.css`). Tiles reach CSS as custom properties from `ornamentCss()` in the root layout.
- **Event card:** ogee jharokha arch (CSS mask in `cqw`, so it scales with the card) and kalash finial; double gold rule (SVG arch joined to CSS side rules below the springline); paisley corners; paper grain; per-event paper, motif, emblem and border band; foil date seal; fabric chips with pinked edges (silk sheen, cotton weave, brocade buti); posies spilling over three edges.
- **Shisha glints** (Mehendi, Sangeet) and **twinkling stars** (Reception), from direction B: CSS opacity/scale, only while on screen.
- **Section headers** (from B): a toran of mango leaves and marigolds hangs from the top of every section after the welcome; each heading has the rangoli rosette above it and a faint gold rangoli behind.
- **Dividers:** paisley rules (two kalkas round a diamond) between blocks; the marigold hairline in the plain cards; a three-mirror rule on the shisha cards; garland cords between FAQ rows.
- **Travel:** an ivory boarding pass with a perforated stub and the Udaipur stamp; a brass key tag with the booking code; the FAQ panel with the lotus bloom.
- **Headings** also carry A's paisley rule below the title (`--prule`).
- **Welcome:** the greeting sits in a jharokha window: the card arch, double rule and paisley corners over a pale paper wash, no paper edge.
- **Save the Date:** a heavy ivory card in a carved sandstone frame like the gate (jaali relief, gold-inlaid bevel, carved rosettes), a marigold swag across the top. The foil is painted on canvas: brushed metallic gradient, an embossed jaali of eight-point stars, a highlight, a double hairline, the embossed medallion and monogram, and a CSS sheen that sweeps while on screen. Under it a letterpress date (deep maroon ink, light edge below). Confetti is marigold and rose petals (`confetti.shapeFromPath`).
- **Countdown:** a carved wooden departure board under the card arch: brass destination plate, brass-bezelled ivory split-flap tiles with hinge pins, brass label plates, a sill with two flickering diyas, and a gold progress arc along the arch from `saveTheDate.sentOn` to the day. A line under it changes with the days left (`cdFar` ≥ 60, `cdMonths` ≥ 30, `cdWeeks` ≥ 8, `cdSleeps` ≥ 2, `cdSoon`).
- **Venue:** an ivory map card (double rule, paisley corners) with an illustrated placeholder map; the route draws with scroll and the chhatri pin lands.
- **Shagun envelope** (`components/art/keepsakes.tsx`): red with gota-patti trim (gold ribbon with pale leaf capsules), a lattice lining, the gate's wax seal. Blessings opens it and the card rises out, framed by a jasmine strand (`--jasmine` border-image); a brass kalash between two diyas below. RSVP seals it.
- **RSVP:** the ivory panel with jaali corners; fields are letterpress lines (a dark rule with a light edge), chips with a marigold-bud tick, brass − / + buttons, a ruled note, a wax-red "Seal & send".
- **Finale:** sky lanterns on one canvas across the section; the closing line under a toran with a marigold ladi down each side; the monogram in foil.
- Reveals animate only transform, opacity and clip-path. Reduced motion shows everything drawn and still.

## 7. Layout

- **Mobile first at 390×844.** A single 430px content column with inline padding `max(20px, env(safe-area-inset-left))`.
- **Sections are sized to their content** plus the spacing scale (`space` in lib/theme.ts → `--space-section`: 96px on a phone, ~150px at 1440, capped at 160). Only the opening fills a screen (`100svh`), and the pinned story is as tall as its horizontal travel. A small marigold garland bridges each gap, so no stretch longer than one gap is empty.
- `100dvh` is used only for the fixed gate overlay.
- **Desktop (≥ 1024px):** a centred **600px text column**. The side margins hold the garden (components/Margins.tsx):
  - a vine on each side grows downward with scroll, its tip always on screen, and drifts at half the content's speed;
  - blooms open as the vine reaches them, with flower beds at the foot;
  - it fades in after the opening.

  The story's chapter panels are 520px, so the active chapter rests centred with its neighbours in view. There's no phone bezel and the layout is never stretched to full width.
- Touch targets ≥ 44px. Fixed UI respects `env(safe-area-inset-*)`.
- RTL: logical properties only (`margin-inline`, `inset-inline-start`). The horizontal story pin reverses direction under `dir="rtl"`.

## 8. Motion language

**Ownership:** GSAP plus ScrollTrigger, SplitText, DrawSVG, MotionPath and Flip own every timeline and every scroll-linked motion.
CSS transitions handle hover, press and focus. Lenis smooths wheel scrolling **on desktop only** (touch keeps native scroll) and drives `ScrollTrigger.update`.

**Personality:** slow in, soft settle, like fabric and paper. Named eases:

| Name | Ease | Used for |
|---|---|---|
| `heavy` | `power3.inOut` | Large objects: the strand curtain |
| `swing` | `power1.inOut` | The gate doors, visibly moving ~100 ms after they start. GSAP's `power2` is cubic, so it read as late. |
| `fabric` | `sine.inOut` | Strand sway, curtains, lanterns |
| `settle` | `power2.out` | Things coming to rest: cards, text |
| `ink` | `power1.inOut` | Writing, line draws |
| `light` | `expo.out` | Blooms, glows |
| `play` | `back.out(1.6)` | **Only** buttons, confetti, the stamp. Never on anything ceremonial. |

**Rules**
- Animate only `transform`, `opacity` and `clip-path`, plus `filter` on at most one layer per scene. Never layout properties.
- Scroll-linked motion uses `scrub: 0.6–1` for weight. Nothing reverses awkwardly: one-shot reveals use `once: true`.
- No text parallax. Text enters once and then stays put.
- Loops (seal glow, scroll cue, foil sweep, petals, lanterns) pause when off-screen (IntersectionObserver) and when the tab is hidden (`visibilitychange`). Nothing loops forever unattended.
- **Reduced motion** (`gsap.matchMedia('(prefers-reduced-motion: reduce)')`): every scene has a crossfade-only version. All content is visible, nothing is pinned, there are no particles, and the gate opens with a 400ms fade.

**Device tiers** (decided once at boot): `low` if `hardwareConcurrency ≤ 4` or `deviceMemory ≤ 4` or Save-Data is on. `low` halves particle counts, drops the desktop margin parallax, uses static foil and caps confetti at 40.

## 9. Asset slots

Every visual is a named slot `{scene}.{name}`, for example `gate.door-left`, `stage.arches` or `story.ch2`. Each slot has:
1. a placeholder that already looks intentional (gradient plus SVG silhouette in palette colours),
2. a target file at `/public/assets/generated/{scene}/{name}.webp` (alpha where transparent; RGBA PNG masters in `asset-pipeline/masters/`),
3. an entry in `ASSETS.md` giving size, format, depth and the AI prompt.

When the file exists, the slot swaps to it and needs no component edit.

**Art direction for all generated imagery** (fixed now so every image matches): *"hand-painted gouache and gold-leaf illustration on textured cotton paper, Rajasthani miniature influence simplified to modern restraint, soft diffused light, palette of sage, parchment, antique gold, blush rose and deep moss, no text, no people's faces in close-up"*.

## 10. Accessibility and real-world constraints

- The gate's "Tap to open" is a real `<button>`. A visible **Skip intro** link jumps to Scene 3 in its end state.
- Everything is keyboard reachable with a visible focus ring (2px `--gold-ink`, 3px offset). The expanded event sheet traps focus and closes with Esc.
- The scratch card has a **Reveal** button alternative. Flip digits expose an `aria-live="off"` text equivalent with a polite per-minute summary.
- Contrast pairs are as listed in §3. Text over textures is checked with the texture applied.
- Audio never autoplays. It starts only on the gate tap, fades over 2.5s, and the toggle is always visible.
- Budgets: LCP < 2.5s on simulated 4G. The LCP element is the server-rendered gate (SVG and CSS), so it doesn't wait on JS.
  **JS, measured with `@next/bundle-analyzer` in step 3** (modern browsers; the 39KB `noModule` polyfill chunk is never downloaded by them, and my step-2 figure of 236KB wrongly counted it):

  | Part | gz |
  |---|---|
  | react-dom | 64KB |
  | Next client runtime | 67KB |
  | gsap core | 20KB |
  | ScrollTrigger + Observer | 25KB |
  | Our code (content in 4 languages, light arc, the whole opening) | 19KB |
  | Runtime | 2KB |
  | **Total** | **≈ 197KB** (Turbopack and webpack builds are within 0.5KB) |

  No other GSAP plugin is in the first load. Lenis (6KB) is a lazy chunk that loads only on fine-pointer devices.
  **Budget: ≤ 210KB gz on first load.** Each later scene brings its extras lazily (SplitText, confetti, canvases, the map embed).
  Analyse with `ANALYZE=static npx next build --webpack` (report in `.next/analyze/client.html`). Turbopack has its own `npx next analyze`.

### Checks we keep on every build (carried over from the removed taste skill)
| Check | How |
|---|---|
| Text contrast ≥ 4.5:1 (≥ 3:1 for large headings and ornaments) | `npm run check` (fails the run) |
| Touch targets ≥ 44px, ≥ 8px apart | Review at 390 and 320 wide in each scene's screenshot pass |
| Visible focus ring; Tab reaches the skip link first | Keyboard walk-through per scene |
| Every control has a name, every image alt text, every field a visible label | Playwright accessibility snapshot per scene |
| Headings go one level at a time, one `h1` (the names) | Accessibility snapshot |
| Reduced motion: everything rests, nothing stays hidden | `prefers-reduced-motion` run in step 6 |
| No sideways scroll at 320 | Screenshot pass |
