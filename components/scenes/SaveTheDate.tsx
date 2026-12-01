'use client';
/**
 * Scene 6 · Save the Date (STORYBOARD.md). A heavy invitation card set in a carved sandstone frame like the gate's,
 * a marigold swag across the top, the card sealed under gold foil with an embossed jaali and a moving sheen.
 * Scratch 60% (or press Reveal) and the foil dissolves onto a letterpress date, with a burst of marigold and rose
 * petals. canvas-confetti is imported only at that moment, and never under reduced motion.
 */
import { useEffect, useRef, useState } from 'react';
import { wedding } from '@/content/wedding';
import { ease, getTier, gsap, prefersReducedMotion, useGSAP } from '@/lib/motion';
import { scratchable } from '@/lib/scratch';
import { scallop } from '../art/opening';
import { Swag } from '../art/keepsakes';
import { useLang } from '../lang';
import type { SceneProps } from './props';

const { initials } = wedding.couple;
const MEDAL = scallop(50, 50, 44, 22, 3.4);

/** One cell of the jaali: an eight-point star in a lozenge, with a ring, tiled every `s` px. */
function jaali(s: number, w: number, h: number) {
  const path = new Path2D();
  for (let y = -s; y < h + s; y += s)
    for (let x = (y / s) % 2 ? -s / 2 : 0; x < w + s; x += s) {
      const [r1, r2] = [s * 0.42, s * 0.2];
      for (let i = 0; i <= 16; i++) {
        const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
        const r = i % 2 ? r2 : r1;
        if (i) path.lineTo(x + r * Math.cos(a), y + r * Math.sin(a));
        else path.moveTo(x + r * Math.cos(a), y + r * Math.sin(a));
      }
      path.moveTo(x + s * 0.13, y);
      path.arc(x, y, s * 0.13, 0, Math.PI * 2);
    }
  return path;
}

/** Gold foil: a brushed metallic gradient, an embossed jaali (light edge up-left, shadow down-right), a soft
 *  highlight and a double hairline border. The monogram and the moving sheen are separate layers. */
function paintFoil(canvas: HTMLCanvasElement) {
  const { width: w, height: h } = canvas.getBoundingClientRect();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d')!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalCompositeOperation = 'source-over';
  const g = ctx.createLinearGradient(0, 0, w, h * 0.7);
  (
    [
      ['#7d5f26', 0],
      ['#c9a75a', 0.18],
      ['#f3e3b0', 0.33],
      ['#b38f45', 0.48],
      ['#ead08a', 0.64],
      ['#8a6a2e', 0.82],
      ['#d4b46c', 1],
    ] as const
  ).forEach(([c, o]) => g.addColorStop(o, c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 1.5) {
    ctx.fillStyle = Math.random() < 0.5 ? `rgba(255,246,214,${(Math.random() * 0.1).toFixed(3)})` : `rgba(80,52,12,${(Math.random() * 0.08).toFixed(3)})`;
    ctx.fillRect(0, y, w, 1);
  }
  const lattice = jaali(30, w, h);
  ctx.lineWidth = 1.1;
  ctx.translate(-0.6, -0.6);
  ctx.strokeStyle = 'rgba(255,249,224,0.55)';
  ctx.stroke(lattice);
  ctx.translate(1.2, 1.2);
  ctx.strokeStyle = 'rgba(74,48,10,0.42)';
  ctx.stroke(lattice);
  ctx.translate(-0.6, -0.6);
  const hl = ctx.createRadialGradient(w * 0.3, h * 0.2, 0, w * 0.3, h * 0.2, w * 0.7);
  hl.addColorStop(0, 'rgba(255,250,228,0.4)');
  hl.addColorStop(1, 'rgba(255,250,228,0)');
  ctx.fillStyle = hl;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(255,246,214,0.7)';
  ctx.lineWidth = 1;
  ctx.strokeRect(9.5, 9.5, w - 19, h - 19);
  ctx.strokeStyle = 'rgba(90,62,16,0.5)';
  ctx.strokeRect(13.5, 13.5, w - 27, h - 27);
}

export default function SaveTheDate({ main }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const done = useRef(false);
  const [revealed, setRevealed] = useState(false);
  const { t, s, date } = useLang();
  const { contextSafe } = useGSAP({ scope: root });

  const reveal = contextSafe((viaKeyboard = false) => {
    if (done.current) return;
    done.current = true;
    setRevealed(true);
    const reduce = prefersReducedMotion();
    const el = root.current!;
    const tl = gsap.timeline();
    tl.to([canvas.current, '.std-mono', '.std-sheen'], { autoAlpha: 0, duration: 0.4, ease: 'power1.out' }, 0).to('.std-help', { autoAlpha: 0, duration: 0.3 }, 0);
    if (!reduce) {
      tl.fromTo('.std-under', { scale: 1.04 }, { scale: 1, duration: 0.5, ease: ease.play }, 0.1);
      navigator.vibrate?.(30);
      import('canvas-confetti').then(({ default: confetti }) => {
        const r = el.querySelector('.std-card')!.getBoundingClientRect();
        const low = getTier() === 'low';
        const petal = confetti.shapeFromPath({ path: 'M0 -7C4.6 -4 4.6 4 0 7C-4.6 4 -4.6 -4 0 -7Z' });
        const rose = confetti.shapeFromPath({ path: 'M0 -5C5.5 -6 7 2 0 7C-7 2 -5.5 -6 0 -5Z' });
        const origin = { x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height * 0.35) / innerHeight };
        const burst = (colors: string[], shapes: confetti.Shape[], n: number) =>
          confetti({ particleCount: n, spread: 80, startVelocity: 30, gravity: 0.55, drift: 0.2, scalar: 1.25, ticks: 240, origin, colors, shapes, disableForReducedMotion: true });
        burst(['#f0a03a', '#e08a1e', '#f6b847', '#d47f17'], [petal], low ? 26 : 50);
        burst(['#b8336a', '#c8474c', '#d6608f', '#a3232a'], [rose], low ? 14 : 30);
      });
    }
    if (viaKeyboard) tl.call(() => el.querySelector<HTMLElement>('.std-under')?.focus(), undefined, 0.45); // the date is announced
  });

  // Paint the foil once its font is in; repaint on resize until the guest starts scratching.
  useEffect(() => {
    const c = canvas.current!;
    let started = false;
    let stop = () => {};
    document.fonts.ready.then(() => {
      if (done.current) return;
      paintFoil(c);
      stop = scratchable(c, {
        onStart: () => {
          started = true;
          gsap.to(root.current!.querySelectorAll('.std-mono, .std-sheen'), { autoAlpha: 0, duration: 0.3, ease: 'power1.out' });
        },
        onDone: () => reveal(),
      });
    });
    const ro = new ResizeObserver(() => !started && !done.current && paintFoil(c));
    ro.observe(c);
    // the sheen sweeps only while the card is on screen
    const io = new IntersectionObserver(([e]) => root.current?.classList.toggle('live', e.isIntersecting));
    io.observe(c);
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={root} className="std">
      <h2 className="sh t-label">{s('saveTheDate')}</h2>
      <div className="std-frame">
        <div className="std-card">
          <div className="std-under" tabIndex={-1}>
            <p className="std-wd t-label" suppressHydrationWarning>
              {date(main.start, { weekday: 'long' })}
            </p>
            <p className="std-day" suppressHydrationWarning>
              {date(main.start, { day: 'numeric' })}
            </p>
            <p className="std-month" suppressHydrationWarning>
              {date(main.start, { month: 'long' })}
            </p>
            <p className="std-yc t-label" suppressHydrationWarning>
              {date(main.start, { year: 'numeric' })} · {t(wedding.saveTheDate.city)}
            </p>
          </div>
          <canvas ref={canvas} className="std-foil" aria-hidden />
          <div className="std-sheen" aria-hidden />
          <div className="std-mono" aria-hidden>
            <svg viewBox="0 0 100 100">
              <path d={MEDAL} />
              <circle cx="50" cy="50" r="36" />
            </svg>
            <span>
              {initials[0]} · {initials[1]}
            </span>
          </div>
        </div>
        <Swag className="std-swag" />
      </div>
      <div className="std-help">
        <p className="t-body t-muted">{s('scratchHint')}</p>
        <button type="button" className="std-reveal" onClick={(e) => reveal(e.detail === 0)} disabled={revealed}>
          {s('reveal')}
        </button>
      </div>
    </div>
  );
}
