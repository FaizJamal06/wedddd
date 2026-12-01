'use client';
/**
 * Scene 13 · Finale (STORYBOARD.md). Sky lanterns rise over the night sky (one canvas across the whole section,
 * 14 lanterns, 7 on the low tier; nearer ones larger and quicker). The closing line hangs under a toran with a
 * marigold ladi down each side, the monogram in foil below, and Share.
 * The canvas runs only while the section is on screen and the tab is visible. Reduced motion: one still frame.
 */
import { useEffect, useRef } from 'react';
import { wedding } from '@/content/wedding';
import { getTier, prefersReducedMotion } from '@/lib/motion';
import { strandVars } from '../art/opening';
import { useLang } from '../lang';
import './closing.css';

const { initials } = wedding.couple;

/** One sky lantern on an offscreen canvas (2× for sharpness): a warm halo, a paper body with ribs, the flame. */
function lanternSprite() {
  const c = document.createElement('canvas');
  c.width = 96;
  c.height = 128;
  const g = c.getContext('2d')!;
  g.scale(2, 2);
  const halo = g.createRadialGradient(24, 40, 2, 24, 40, 30);
  halo.addColorStop(0, 'rgba(255,190,110,0.55)');
  halo.addColorStop(1, 'rgba(255,150,70,0)');
  g.fillStyle = halo;
  g.fillRect(0, 0, 48, 64);
  const body = g.createLinearGradient(0, 14, 0, 50);
  body.addColorStop(0, '#ffe6a8');
  body.addColorStop(0.6, '#f7b24e');
  body.addColorStop(1, '#e0782a');
  g.fillStyle = body;
  g.beginPath();
  g.moveTo(11, 14);
  g.quadraticCurveTo(24, 9, 37, 14);
  g.lineTo(32, 48);
  g.quadraticCurveTo(24, 51, 16, 48);
  g.closePath();
  g.fill();
  g.strokeStyle = 'rgba(160,80,20,0.35)';
  g.lineWidth = 0.8;
  for (const x of [17.5, 24, 30.5]) {
    g.beginPath();
    g.moveTo(x + (x - 24) * 0.35, 13);
    g.lineTo(x, 49);
    g.stroke();
  }
  g.fillStyle = '#fff3c4';
  g.beginPath();
  g.ellipse(24, 47, 3, 4.5, 0, 0, Math.PI * 2);
  g.fill();
  return c;
}

/** Runs the lanterns on `canvas`; returns a cleanup. Positions are deterministic per lantern, so a reduced-motion
 *  still frame looks composed rather than random. */
function lanterns(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d')!;
  const sprite = lanternSprite();
  const n = getTier() === 'low' ? 7 : 14;
  const still = prefersReducedMotion();
  const rnd = (k: number) => Math.abs(Math.sin(k * 12.9898) * 43758.5453) % 1; // a fixed scatter, same every load
  const L = Array.from({ length: n }, (_, i) => {
    const depth = 0.45 + rnd(i + 1) * 0.5; // 0.45 (far) → 0.95 (near)
    return { x: 0.06 + ((i * 0.618034) % 1) * 0.88, depth, period: 15 - depth * 7, phase: rnd(i + 31), sway: 4 + depth * 8 };
  });
  let w = 0;
  let h = 0;
  let raf = 0;
  let onScreen = false;
  const draw = (ms: number) => {
    ctx.clearRect(0, 0, w, h);
    const sec = ms / 1000;
    for (const l of L) {
      const p = (sec / l.period + l.phase) % 1; // 0 at the bottom → 1 off the top
      const size = 44 * l.depth;
      const y = h + size - p * (h + size * 2.4);
      const x = l.x * w + Math.sin(sec * 0.7 + l.phase * 9) * l.sway;
      ctx.globalAlpha = Math.min(1, p * 6, (1 - p) * 5) * (0.55 + l.depth * 0.45);
      ctx.drawImage(sprite, x - size / 2, y - size * 0.67, size, size * 1.33);
    }
    ctx.globalAlpha = 1;
  };
  const loop = (ms: number) => {
    draw(ms);
    raf = requestAnimationFrame(loop);
  };
  const run = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    if (still) draw(4200);
    else if (onScreen && !document.hidden) raf = requestAnimationFrame(loop);
  };
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(2, devicePixelRatio || 1);
    [w, h] = [r.width, r.height];
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    run();
  };
  const io = new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    run();
  });
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  io.observe(canvas);
  document.addEventListener('visibilitychange', run);
  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    document.removeEventListener('visibilitychange', run);
  };
}

export default function Finale() {
  const { s, t } = useLang();
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => lanterns(canvas.current!), []);

  // The invitation itself, not this guest's personal page.
  const share = async () => {
    const url = `${location.origin}/`;
    const title = t(wedding.site.title);
    if (navigator.share) {
      try {
        await navigator.share({ title, text: t(wedding.site.description), url });
      } catch {} // dismissed
      return;
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`, '_blank', 'noopener');
  };

  return (
    <div className="fin">
      <canvas ref={canvas} className="fin-sky" aria-hidden />
      <div className="fin-frame" style={strandVars}>
        <span className="fin-ladi fin-ladi-l" aria-hidden />
        <span className="fin-ladi fin-ladi-r" aria-hidden />
        <p className="t-display fin-line">{s('finaleLine')}</p>
        <p className="fin-mono" aria-hidden>
          {initials[0]} · {initials[1]}
        </p>
      </div>
      <button type="button" className="fin-share" onClick={share}>
        {s('share')}
      </button>
    </div>
  );
}
