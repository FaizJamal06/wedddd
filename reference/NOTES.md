# Reference study: `ref.mp4`

Screen recording of a commercial template opened in the Instagram in-app browser (384×848 at 60fps, 34.5s, with audio).
We use it for **mechanics and pacing only**. Its artwork, layout, copy and branding are off-limits.

Method: frames at 2fps in `frames/`, contact sheets in `sheets/`, and a per-frame motion-energy curve
(`motion.tsv`: mean absolute luma difference between consecutive frames at 96px wide) to time each beat.
The motiscope plugin wasn't installed (Step A hadn't been run), so this curve replaced it.

## Measured timeline (opening)

| t (s) | Beat | Evidence |
|---|---|---|
| 0.0 – 2.6 | Idle on closed doors. Sage embossed leaf panels, gold centre seam, cream medallion reading "TAP TO OPEN". | Energy ≈ 0. Tiny blips at 0.9s and 1.9s (probably a 1s shimmer loop) |
| ~2.6 | Tap | First energy rise |
| 2.6 – 3.4 | **Dead time.** Nothing visible moves for about 0.8s after the tap. | Energy < 0.15 |
| 3.4 – 5.9 | Doors part. The medallion splits along the seam and each half rides out with its door. The left door darkens as it turns (fake 3D lighting). | Energy climbs steadily to a peak at 5.9s, so it's an **ease-in**: slow start, fastest as it leaves the frame |
| 5.9 – 6.5 | Cream fabric curtains fill the frame (they were behind the doors) | Energy dip |
| 6.5 – 8.5 | Curtains draw aside into tie-backs, a valance drops in, and the garden is revealed (fountain, topiary, roses) | Peak at 7.4s, then decays (ease-in-out, about 2.0s) |
| 8.6 / 8.9 / 9.3 | Heart and "We're getting married", then the groom's name, then the bride's name with parents' lines | Staggered fades about 0.35s apart, each about 0.6s |
| 9.6 – 11.3 | Static hold with a "SCROLL ⌄" cue. Curtains have a faint residual sway. | Low, decaying energy |
| 11.4 → | User scrolls | Big spikes (scroll is user-driven) |

**From tap to names fully shown takes about 7.0s**, including 0.8s where nothing responds. Our target is about 5.0s, with feedback within 80ms.

Page after the opening (11.4s – 32s, about 10 phone screens): names over the curtain-and-garden stage → welcome paragraph →
"Scratch to Reveal" heart → photo → countdown boxes → program timeline → venue with an embedded Google Map →
dress code → pre-wedding events → accommodation → transportation → gifts → RSVP form → "We can't wait to celebrate with you!".
A floral vine border runs down both edges the whole way. Persistent UI: a music toggle (top right), an "Arabic" language pill (bottom left),
and a "Use this Design" sales button (bottom right).

## What works (keep the mechanic, not the look)

1. **The ritual of tapping to open.** One clear action, one big payoff. The tap is a natural point to unlock audio.
2. **The seal belongs to the doors.** Splitting the medallion along the seam gives the opening a physical logic: the seal breaks *because* the doors part.
3. **Layered depth on reveal.** Doors, then curtains, then garden stage gives three planes, and each reveal feels earned.
4. **Scratch-to-reveal.** It's the only moment after the opening where the guest *does* something, and it's the most memorable beat on the page.
5. **Calm vertical rhythm.** Generous spacing, one idea per block, small ornamental dividers (heart + hairline). It reads well on a phone.
6. **Restraint.** Two or three colours, embossed texture instead of shadows, and no gimmicks besides the scratch.

## What's weak (we fix these)

| Weakness | Our fix |
|---|---|
| 0.8s of dead time after the tap, so the first press feels broken | Seal presses within 80ms and cracks by 420ms. Doors start at 300ms. |
| Doors ease *in*, so they leave at full speed and the stop feels abrupt | Heavy `power3.inOut` swing that settles. Light blooms through the gap so the eye has somewhere to go. |
| Doors and curtains are two near-identical reveals in sequence (~4.5s) | They overlap: the strand curtain starts parting while the gate is still swinging. Different materials (carved wood vs. flower strands) make the two reveals feel distinct. |
| After the opening the story stops and it becomes a static info page | The scroll *is* the day: a continuous dawn → night light arc, plus a pinned story chapter, interactive moments spaced roughly every 3 screens |
| Vine borders are wallpaper: identical from top to bottom | Vines grow with scroll (stroke draw) and blooms open at section milestones. The garden is visibly more lush at the end than at the start. |
| No couple story | Scene 5: pinned horizontal "Our Story" in 4–5 chapters |
| No per-guest personalization | `?to=` greeting (Scene 4). Optional static per-guest routes so the WhatsApp preview is personal too. |
| Save-the-date has no follow-up action | Scratch reveal leads to **Add to Google Calendar / Download .ics** |
| Event info is split across timeline, venue, dress code and pre-wedding sections | One card per event holding date, time, venue, dress code and map. Any detail is ≤ 2 taps away. |
| Google Map iframe loads eagerly (heavy, slows LCP, breaks the visual style) | Illustrated map card. The real embed loads only on tap. |
| Countdown is four static boxes | Flip digits that animate only when a digit changes |
| RSVP is a generic form with a single "attending?" dropdown | Attendance per event, guest count, dietary needs. Submit plays a fold → envelope → wax seal → send animation, with an honest error path. |
| No sharing, and the finale is static text | Night finale with lanterns and soft fireworks, plus a Share button (Web Share API, WhatsApp fallback) |
| Visible watermark and a "Use this Design" upsell inside the invite | Nothing commercial on the guest's screen |

## Don't carry over

The sage leaf door panels, cream oval medallion, cream pearl-trim curtains, fountain/topiary garden composition, vine border art,
heart-shaped scratch card and its copy are all theirs. Our seal, gate, curtain material, garden and ornaments are drawn fresh (see `DESIGN.md`).
