# ASSETS.md: shot list

Every visual on the site is a named **slot** with a drawn placeholder. Drop a file at the path below and the slot uses it on the next build, with no code change (`lib/assets.ts` scans the folder).
This follows the stage restructure in `asset-pipeline/STAGE_RESTRUCTURE.md`, with one correction to how `stage.arches` is sized (see below).
Slots for scenes 0–7 are listed. Scenes 8–13 are added as each one is built.

## Conventions
- **Path:** slot `stage.arches` → `public/assets/generated/stage/arches.webp`. WebP only in `public/`, with alpha where transparent. RGBA PNG masters live in `asset-pipeline/masters/`.
- **One file per slot.** There are no portrait/landscape pairs. Each layer has its own aspect ratio, and the layout places and crops it (rules per slot below).
- **Transparent layers:** matte from dual white/black renders (`asset-pipeline/matte.py`). Convert with `cwebp -q 88 -alpha_q 90`.
- **Status** is tracked in `public/assets/generated/MANIFEST.md`.

## Art direction (paste in front of every prompt; the style reference is `asset-pipeline/style-key.png`)
> Hand-painted gouache and gold-leaf illustration on textured cotton paper, Rajasthani miniature influence simplified to modern restraint, soft diffused light, palette of sage green, parchment ivory, antique gold, blush rose and deep moss, delicate linework, no text, no lettering, no monograms, no people, no faces, no watermark.

For transparent layers, add: *"isolated on a plain background, clean edges, no ground shadow outside the subject"*.

## Scene 0–1 · the gate

| Slot | File | Size | Alpha | Placement | Status |
|---|---|---|---|---|---|
| `gate.door-left` | `generated/gate/door-left.webp` | 640×2560 | no | left leaf behind the stone arch; swings on its left edge. The top ~25% hides behind the arch. | **delivered** |
| `gate.door-right` | `generated/gate/door-right.webp` | 640×2560 | no | right leaf, mirror position | **delivered** |
| `gate.seal` | `generated/gate/seal.webp` | 360×360 | yes | on the seam, split in two by the site | pending |

- **Doors:** generated as one closed double door and split at the exact centre seam (MANIFEST.md has the crop and split positions). The CSS adds the brass rings, the dusk-to-diya lighting and the swing shading on top, so the images carry no rings, ribbon or seal.
- **Seal:** a blank vermilion wax seal seen from above, with an embossed rim and a smooth, slightly recessed centre. **No letters**: the site draws the couple's initials on top from `content/wedding.ts`, so they follow the content and split with the halves. **No crack**: the crack is animated.
- **Code-drawn (no image needed):** the arch and gateway, the dusk sky, stars, wall, diyas, mauli thread and light effects.

## Scene 2–3 · the stage behind the curtain

Three isolated transparent layers. They move at different depths (push-in on reveal, parallax on scroll), so each must be a separate image. **There is no sky image:** the dawn glow and light rays are drawn in CSS/SVG in the `--glow` colour of the current light stop, so they shift with the light arc.

| Slot | File | Size (gen → delivery) | Aspect | Placement in the layout | Prompt (after the art direction) |
|---|---|---|---|---|---|
| `stage.arches` | `generated/stage/arches.webp` | 1376×768 → **2880×1620** | 16:9 | **A strip sized to its band, not stretched over the viewport.** The box is `height: max(45%, 100vw × 9/16)` with the 16:9 aspect, bottom-anchored and centred. A phone (390×844) shows a **centre crop** about 675px wide (the middle ~58% of the strip); desktop shows the full width. Keep the key arch in the middle half of the frame. | *A row of pale sandstone haveli arches with a parapet and two small chhatri domes on the roofline, seen straight on at a distance, warm morning light, slightly hazy for atmospheric depth; everything above the parapet transparent.* |
| `stage.mandap` | `generated/stage/mandap.webp` | 1232×928 → **1440×1080** | 4:3 | Bottom-centre, `width: min(94%, 540px, 48svh)`. That's about 367×275 on a phone and never taller than ~36% of the screen, so the names and scroll cue keep their space. | *An ivory wedding mandap with four slim pillars and a domed canopy, marigold garlands draped between the pillars, a row of lit clay diyas on a low stone platform, front view, isolated.* |
| `stage.blooms` | `generated/stage/blooms.webp` | 1024×1024 → **1024×1024** | 1:1 | Bottom-left corner, `width: min(54%, 380px)`, anchored bottom-left. The right corner is the **same file mirrored** with `scaleX(-1)`, so put nothing in it that reads wrong mirrored. | *A lush corner cluster of flowers growing up from the bottom-left: marigolds, blush roses, jasmine and deep green leaves, densest in the corner and thinning towards the top-right, isolated.* |

Code-drawn and needing no images: the strand curtain (*ladi*), toran, petals, divider, sun glow and rays.

## Scene 5 · our story (polaroids)

| Slot | File | Size | Alpha | Notes |
|---|---|---|---|---|
| `story.ch1` … `story.ch4` | `generated/story/ch1.webp` … `ch4.webp` | 1080×1350 (4:5) | no | **Ideally the couple's own photographs**, cropped to 4:5. The frame shows the image ~16% wider than the polaroid window so it can drift for depth, so keep faces away from the left and right edges. One slot per chapter in `content/wedding.ts` (`story[].slot`). |

Illustrated stand-ins, if real photos aren't ready (after the art direction):
- **ch1** *A quiet old library with tall wooden shelves of books in muted colours and a bright window, warm afternoon light.*
- **ch2** *Hampi at sunrise: rounded granite boulders, a small stone temple tower on a hill, a pale gold sun.*
- **ch3** *Udaipur at dusk from a rooftop: an ivory lakeside palace with domes, still teal water with reflections, a string of warm lanterns overhead.*
- **ch4** *A garden wedding arch made of marigold and jasmine strands over soft green lawn, two lanterns on posts.*

The keepsakes (library card, ticket stub, pressed marigold, rings), the thread and the knots are code-drawn.

## Scenes 6–7
No images. The save-the-date card, its gold foil and the flip cards are drawn in code.

## Cards and section headers · `deco` (scenes 8 and 10, and every section top)
Four slots. Each already has a drawn placeholder in `components/art/ornaments.tsx`; drop the file in and it replaces the drawing (the toran through `ornamentCss`, the others through `<Slot>`). Transparent WebP, no shadows baked in (CSS adds them).

| Slot | File | Size | Alpha | Placement | Prompt (after the art direction) |
|---|---|---|---|---|---|
| `deco.posy` | `generated/deco/posy.webp` | 768×768 (1:1) | yes | Its **centre** sits on a card corner or edge at 23–30% of the card width, rotated and mirrored freely, so half of it spills off the card. Mehendi, Haldi, Wedding, the ticket and the FAQ. Keep it round and dense at the centre, leaves and buds thinning outward in every direction. | *A small round posy seen from above: three orange and yellow marigolds, one deep red rose, jasmine buds and glossy mango leaves radiating outward, isolated.* |
| `deco.posy-night` | `generated/deco/posy-night.webp` | 768×768 (1:1) | yes | Same placement, on the Sangeet and Reception cards. | *The same round posy for an evening party: white jasmine, ivory and magenta roses, tuberose buds, dark green leaves radiating outward, isolated.* |
| `deco.toran` | `generated/deco/toran.webp` | 224×320, shown 40px tall | yes | **Tiles horizontally** across the top of every section (`background-repeat: round`), so the left and right edges must join seamlessly. One repeat: a cord along the top, one hanging mango leaf, half a marigold on each edge so neighbours complete it. | *One seamless repeat of a door toran: a twisted golden cord, one long glossy mango leaf hanging straight down, marigold beads on the cord, front view, isolated.* |
| `deco.stamp` | `generated/deco/stamp.webp` | 400×496 (100:124) | yes | Pinned to the boarding pass corner, 66px wide, tilted 8°. Include the perforated white border; the site draws nothing on top. | *A vintage Indian postage stamp with a perforated white border: a painted ivory lake palace with domes over teal water at dawn, a pale orange sun, a small boat.* |

## Audio

| Slot | File | Spec | Notes |
|---|---|---|---|
| Music | `public/assets/audio/theme.mp3` | 2–3 min, seamless loop, 128kbps stereo MP3, about −16 LUFS | Starts silent on the gate tap and fades in over 2.5 s. Suggested brief: *solo sarangi or bansuri over a soft tanpura drone, slow, warm, no vocals, no percussion for the first 30 s*. Use a licence that allows web use. |
| SFX: seal crack | `public/assets/audio/seal-crack.mp3` | < 400 ms, mono | Very subtle wax crack at −18 dB. Optional. Wired up with the music system in step 4. |

Missing files are fine: the site checks at build time and never requests a file that isn't there.
