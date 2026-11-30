/**
 * Handwriting reveal for the couple's names (STORYBOARD.md, Scene 3). The name is never split into spans,
 * which keeps script joins and shaping intact. We measure each grapheme's extent along the line and move a
 * soft-edged mask through those positions, one beat per letter with a short pause at each join.
 * writingSteps is pure (tested in scripts/check.ts). measureLetters and writeOn need the DOM.
 */
import type { gsap as GSAP } from 'gsap';

export interface Box {
  /** Distance from the inline-start edge of the element, in writing direction. */
  start: number;
  end: number;
}

export interface Step {
  to: number;
  dur: number;
  pause: number;
}

/** Soft edge of the mask, px. The mask is opaque up to --w and clear at --w + EDGE. */
export const EDGE = 18;

/**
 * Turns letter boxes into mask stops. Each letter's beat scales with its width (narrow letters are quicker),
 * then the whole run is scaled to fit [min, max] seconds, so long and short names both read as one gesture.
 */
export function writingSteps(boxes: Box[], o = { perLetter: 0.11, join: 0.04, min: 0.85, max: 1.3 }): Step[] {
  if (!boxes.length) return [];
  const sorted = [...boxes].sort((a, b) => a.start - b.start);
  const avg = sorted.reduce((s, b) => s + (b.end - b.start), 0) / sorted.length || 1;
  let reach = -Infinity;
  const raw = sorted.map((b, i) => {
    reach = Math.max(reach, b.end + 2); // fully opaque past the letter's far edge; never moves backwards
    const k = Math.min(1.6, Math.max(0.6, (b.end - b.start) / avg));
    return { to: reach, dur: o.perLetter * k, pause: i < sorted.length - 1 ? o.join : 0 };
  });
  const total = raw.reduce((s, r) => s + r.dur + r.pause, 0);
  const scale = Math.min(o.max, Math.max(o.min, total)) / total;
  return raw.map((r) => ({ to: r.to, dur: r.dur * scale, pause: r.pause * scale }));
}

/** Grapheme extents of `el`'s text, measured from its inline-start edge (right edge in RTL). */
export function measureLetters(el: HTMLElement, lang: string): Box[] {
  const node = el.firstChild;
  if (!node || node.nodeType !== Node.TEXT_NODE) return [];
  const text = node.textContent ?? '';
  const rtl = getComputedStyle(el).direction === 'rtl';
  const box = el.getBoundingClientRect();
  const range = document.createRange();
  const out: Box[] = [];
  const tops: number[] = [];
  for (const { index, segment } of new Intl.Segmenter(lang, { granularity: 'grapheme' }).segment(text)) {
    if (!segment.trim()) continue;
    range.setStart(node, index);
    range.setEnd(node, index + segment.length);
    const r = range.getBoundingClientRect();
    if (!r.width) continue;
    tops.push(r.top + r.height / 2);
    out.push(rtl ? { start: box.right - r.right, end: box.right - r.left } : { start: r.left - box.left, end: r.right - box.left });
  }
  // Wrapped text: letters on line 2 overlap line 1 along x, so per-letter beats would stutter. One smooth sweep instead.
  if (tops.length && Math.max(...tops) - Math.min(...tops) > box.height / 3) return [{ start: 0, end: box.width }];
  return out;
}

/**
 * A timeline that writes `el` on. `wrap` carries the --w custom property that both the mask (on `el`) and
 * the nib glint read, so they move as one.
 */
export function writeOn(gsap: typeof GSAP, el: HTMLElement, wrap: HTMLElement, lang: string): ReturnType<typeof GSAP.timeline> {
  const boxes = measureLetters(el, lang);
  const steps = writingSteps(boxes);
  const first = Math.min(...boxes.map((b) => b.start), el.offsetWidth);
  const tl = gsap.timeline();
  tl.set(wrap, { '--w': `${first - EDGE}px`, '--nib': 1, immediateRender: false }); // nib appears only when writing starts
  for (const s of steps) {
    tl.to(wrap, { '--w': `${s.to}px`, duration: s.dur, ease: 'power1.inOut' });
    if (s.pause) tl.to({}, { duration: s.pause });
  }
  tl.to(wrap, { '--nib': 0, duration: 0.25, ease: 'power1.out' });
  tl.set(el, { maskImage: 'none', webkitMaskImage: 'none' }, '<');
  return tl;
}
