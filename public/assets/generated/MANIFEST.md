# Generated Assets Manifest

Generated using `asset-pipeline/style-key.png` as the style reference.

## Completed Slots

| Slot | Deliverable | Dimensions | Size | Transparent | Prompt & Processing Notes |
|---|---|---|---|---|---|
| `gate.door-left` | `gate/door-left.webp` | `640×2560` | 214,080 B (≤ 220 KB, WebP q=86) | No | Generated as one closed 9:16 double-door image (`768×1376`) with `style-key.png` reference; cropped symmetrically (`x=40..728`) to `1:2` (`688×1376`) and split at exact centre seam `x=384` in raw (`x=344` in crop) so the slim antique brass edge strip sits cleanly on the inner right edge. Master saved at `asset-pipeline/masters/gate-door-left.png`. |
| `gate.door-right` | `gate/door-right.webp` | `640×2560` | 214,568 B (≤ 220 KB, WebP q=86) | No | Right half of the same `1:2` cropped double-door render (`x=344..688` in crop / `x=384..728` in raw), resized to `640×2560`, with the slim antique brass edge strip on the inner left edge. Master saved at `asset-pipeline/masters/gate-door-right.png`. |
| `gate.seal` | `gate/seal.webp` | `360×360` | 18,724 B (WebP q=90, alpha_q=90) | Yes | Blank round sindoor-vermilion wax seal with irregular rim, gold-accented embossed inner ring, and smooth recessed centre (no initials, no crack). Computed via normalized white/black triangulation matting (`1024×1024` raw pair → `360×360` RGBA PNG master at `asset-pipeline/masters/gate-seal.png`). |

## Pending Slots (Paused on `generate_image` Quota Reset — `4h57m6s`)

In priority order (owner, 2026-12-01):

1. `stage.arches` (`stage/arches.webp`, `2880×1620`, transparent): **regenerate** as a flat, front-on elevation with no perspective side walls, white + black passes. The v1 white-only draft (`raw/stage-arches-white-v1.jpg`) is not used.
2. `stage.mandap` (`stage/mandap.webp`, `1440×1080`, transparent): white + black passes.
3. `stage.blooms` (`stage/blooms.webp`, `1024×1024`, transparent): white + black passes.
4. `story.ch1` … `story.ch4` (`story/ch1.webp` … `ch4.webp`, `1080×1350`, opaque, no matte): one consistent couple across all four if people appear.
5. `deco.posy` (`deco/posy.webp`, `768×768`, transparent): one file; the evening cards recolour it in CSS. (`deco.posy-night` is merged into it.)
6. `deco.toran` (`deco/toran.webp`, `224×320`, transparent, seamless horizontally).

Removed: `deco.stamp` (drawn in code now).
