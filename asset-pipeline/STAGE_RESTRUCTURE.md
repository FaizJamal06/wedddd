# Stage Asset Restructuring Specification

This specification restructures the stage assets to minimize generation quota while improving responsive layout fidelity:

## 1. Eliminated Slots

- **`stage.sky` & `stage.sky@wide`**: Removed.
  - Reason: Dawn glow and morning light rays are rendered in CSS/SVG (`radial-gradient` and procedural light rays tied to `--light` / CSS tokens), allowing continuous color transition with scroll progress without heavy raster layers.

## 2. Consolidated Slots & Deliverables

| Slot | Delivery Path | Delivery Size (Retina Max) | Gen Aspect Ratio | Gen Native | Target Depth / Placement | Transparency |
|---|---|---|---|---|---|---|
| `gate.seal` | `public/assets/generated/gate/seal.webp` | `360×360` (120px @ 3×) | `1:1` | `1024×1024` | Gate seam | **Yes** (dual white/black matte) |
| `stage.arches` | `public/assets/generated/stage/arches.webp` | `2880×1620` (1440px @ 2×) | `16:9` | `1376×768` (2× upscaled) | Back layer (`bottom: 0`, cover/anchored bottom-center) | **Yes** (transparent sky above sandstone parapet) |
| `stage.mandap` | `public/assets/generated/stage/mandap.webp` | `1440×1080` (540px @ 2.5×) | `4:3` (or `1:1`) | `1232×928` / `1024×1024` | Mid layer (`bottom: 0`, centered) | **Yes** (isolated mandap canopy, pillars & diyas) |
| `stage.blooms` | `public/assets/generated/stage/blooms.webp` | `1024×1024` (380px @ 2.7×) | `1:1` | `1024×1024` | Front layer (bottom-left corner; CSS `scaleX(-1)` mirrors right) | **Yes** (isolated corner floral cluster) |

## 3. Quota & Prompt Savings

- Original stage slots: 8 files (requiring 16 raw generations for alpha matting).
- Restructured stage slots: 3 files (requiring 6 raw generations for alpha matting).
- Total savings: **62.5% reduction in generation calls**, while providing cleaner vector-driven sky color shifts and exact corner bloom mirroring.
