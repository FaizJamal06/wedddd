'use client';
import { useRef } from 'react';
import { ScrollTrigger, useGSAP } from '@/lib/motion';
import { isDark, stops, type StopName } from '@/lib/theme';

/** The paper grain is baked into each sky layer (a transparent noise tile), so there's no full-screen blend layer to recomposite on every scroll frame. */
const grad = (s: StopName) => {
  const [a, b, c] = stops[s].sky;
  return `url('/assets/grain-a.png') 0 0 / 256px, linear-gradient(180deg, ${a} 0%, ${b} 55%, ${c} 100%)`;
};

/**
 * The light arc (DESIGN.md §2). Only two fixed sky layers ever exist: `base` holds the current stop, `over`
 * holds the next one and its opacity follows scroll across each boundary (compositor-only). The sky is
 * computed from scroll position on every update, so fast flings and anchor jumps always land on the right state.
 * Text tokens don't move with scroll: each section carries its own stop's tokens via data-stop (lib/theme.ts).
 */
export default function LightArc() {
  const base = useRef<HTMLDivElement>(null);
  const over = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const root = base.current!.closest<HTMLElement>('.inv')!;
    const scenes = Array.from(root.querySelectorAll<HTMLElement>('[data-stop]'));
    const first = (scenes[0]?.dataset.stop ?? 'dawn') as StopName;
    const segs: { from: StopName; to: StopName; st: ScrollTrigger }[] = [];

    scenes.forEach((el, i) => {
      const stop = el.dataset.stop as StopName;
      // Text tokens come from each section's own data-stop (static CSS). Swapping a token on the root here would
      // restyle every element on every frame of its transition (measured: 45–80 ms frames at 4× CPU).
      const prev = scenes[i - 1]?.dataset.stop as StopName | undefined;
      if (prev && prev !== stop) {
        // A polarity flip (dark text ↔ light text) completes inside the scene's horizon spacer, before its text arrives.
        const end = isDark(prev) !== isDark(stop) ? 'top 70%' : 'top 40%';
        segs.push({ from: prev, to: stop, st: ScrollTrigger.create({ trigger: el, start: 'top bottom', end }) });
      }
    });

    let shownBase = '';
    let shownOver = '';
    const paint = () => {
      const y = window.scrollY;
      let b = first;
      let o: StopName | null = null;
      let p = 0;
      for (const s of segs) {
        if (y < s.st.start) break;
        if (y >= s.st.end) {
          b = s.to;
          continue;
        }
        b = s.from;
        o = s.to;
        p = (y - s.st.start) / (s.st.end - s.st.start);
        break;
      }
      if (b !== shownBase) base.current!.style.background = grad((shownBase = b));
      if (o && o !== shownOver) over.current!.style.background = grad((shownOver = o));
      over.current!.style.opacity = o ? p.toFixed(3) : '0';
    };

    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: paint, onRefresh: paint });
    paint();
  });

  return (
    <>
      <div ref={base} className="sky" aria-hidden />
      <div ref={over} className="sky sky-over" aria-hidden />
    </>
  );
}
