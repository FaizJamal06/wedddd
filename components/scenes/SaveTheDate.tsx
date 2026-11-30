'use client';
/**
 * Scene 6 · Save the Date (STORYBOARD.md). A letterpress card sealed under gold foil. Scratch 60% of it (or press
 * Reveal) and the foil dissolves, the date settles, confetti bursts, and the calendar buttons rise in.
 * canvas-confetti is imported only at that moment, and never under reduced motion.
 */
import { useEffect, useRef, useState } from 'react';
import { wedding } from '@/content/wedding';
import type { WeddingEvent } from '@/content/types';
import { buildIcs, googleCalendarUrl, type CalEvent } from '@/lib/calendar';
import { ease, getTier, gsap, prefersReducedMotion, useGSAP } from '@/lib/motion';
import { scratchable } from '@/lib/scratch';
import { useLang } from '../lang';
import type { SceneProps } from './placeholders';

const { partner1, partner2, initials } = wedding.couple;

/** Gold foil with sparkle, an embossed monogram and a hairline border, in CSS px. */
function paintFoil(canvas: HTMLCanvasElement) {
  const { width: w, height: h } = canvas.getBoundingClientRect();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d')!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalCompositeOperation = 'source-over';
  const g = ctx.createLinearGradient(0, 0, w, h);
  (
    [
      ['#8a6a2e', 0],
      ['#d9bf7a', 0.28],
      ['#b89b5e', 0.5],
      ['#f1e2b0', 0.72],
      ['#9c7c3e', 1],
    ] as const
  ).forEach(([c, o]) => g.addColorStop(o, c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < (w * h) / 160; i++) {
    ctx.fillStyle = `rgba(255,248,220,${(Math.random() * 0.4).toFixed(2)})`;
    ctx.fillRect(Math.random() * w, Math.random() * h, 1, 1);
  }
  const family = getComputedStyle(document.documentElement).getPropertyValue('--ff-fraunces').trim() || 'serif';
  ctx.font = `400 ${Math.round(h * 0.24)}px ${family}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const mono = `${initials[0]} · ${initials[1]}`;
  ctx.fillStyle = 'rgba(255,250,230,0.6)';
  ctx.fillText(mono, w / 2 - 1, h / 2 - 1);
  ctx.fillStyle = 'rgba(90,64,20,0.45)';
  ctx.fillText(mono, w / 2 + 1, h / 2 + 1);
  ctx.fillStyle = '#b89b5e';
  ctx.fillText(mono, w / 2, h / 2);
  ctx.strokeStyle = 'rgba(255,246,214,0.65)';
  ctx.lineWidth = 1;
  ctx.strokeRect(10.5, 10.5, w - 21, h - 21);
}

export default function SaveTheDate({ events, main }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const done = useRef(false);
  const [revealed, setRevealed] = useState(false);
  const { t, s, date } = useLang();
  const { contextSafe } = useGSAP({ scope: root });

  const names = `${t(partner1.name)} & ${t(partner2.name)}`;
  const cal = (e: WeddingEvent, url?: string): CalEvent => ({
    uid: `${e.key}-${e.start.slice(0, 10)}@kept-for-two`,
    start: e.start,
    end: e.end,
    title: `${names} · ${t(e.name)}`,
    location: `${t(e.venue.name)}, ${t(e.venue.address)}`,
    description: `${s('dressCode')}: ${t(e.dressCode.note)}`,
    lat: e.venue.lat,
    lng: e.venue.lng,
    url,
  });

  const downloadIcs = () => {
    const blob = new Blob([buildIcs(events.map((e) => cal(e, location.href)))], { type: 'text/calendar;charset=utf-8' });
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: 'wedding.ics' });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  const reveal = contextSafe((viaKeyboard = false) => {
    if (done.current) return;
    done.current = true;
    setRevealed(true);
    const reduce = prefersReducedMotion();
    const el = root.current!;
    const tl = gsap.timeline();
    tl.to(canvas.current, { autoAlpha: 0, duration: 0.4, ease: 'power1.out' }, 0)
      .to('.std-help', { autoAlpha: 0, duration: 0.3 }, 0)
      .fromTo('.std-actions > *', { autoAlpha: 0, y: reduce ? 0 : 12 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.08, ease: ease.settle }, 0.35);
    if (!reduce) {
      tl.fromTo('.std-under', { scale: 1.04 }, { scale: 1, duration: 0.5, ease: ease.play }, 0.1);
      navigator.vibrate?.(30);
      import('canvas-confetti').then(({ default: confetti }) => {
        const r = el.querySelector('.std-card')!.getBoundingClientRect();
        confetti({
          particleCount: getTier() === 'low' ? 40 : 80,
          spread: 70,
          startVelocity: 32,
          scalar: 0.9,
          ticks: 160,
          origin: { x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height / 2) / innerHeight },
          colors: ['#b89b5e', '#d9bf7a', '#d9a5a0', '#7c8b6f', '#f3ebdd'],
          disableForReducedMotion: true,
        });
      });
    }
    if (viaKeyboard) tl.call(() => el.querySelector<HTMLElement>('.std-actions a')?.focus(), undefined, 0.6);
  });

  // Paint the foil once its font is in; repaint on resize until the guest starts scratching.
  useEffect(() => {
    const c = canvas.current!;
    let started = false;
    let stop = () => {};
    document.fonts.ready.then(() => {
      if (done.current) return;
      paintFoil(c);
      stop = scratchable(c, { onStart: () => (started = true), onDone: () => reveal() });
    });
    const ro = new ResizeObserver(() => !started && !done.current && paintFoil(c));
    ro.observe(c);
    return () => {
      stop();
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={root} className="std">
      <h2 className="t-label">{s('saveTheDate')}</h2>
      <div className="std-card">
        <div className="std-under">
          <p className="std-day t-label" suppressHydrationWarning>
            {date(main.start, { weekday: 'long' })}
          </p>
          <p className="std-date t-heading" suppressHydrationWarning>
            {date(main.start, { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
          <p className="std-city t-body">{t(wedding.saveTheDate.city)}</p>
        </div>
        <canvas ref={canvas} className="std-foil" aria-hidden />
      </div>
      <div className="std-help">
        <p className="t-body t-muted">{s('scratchHint')}</p>
        <button type="button" className="std-reveal" onClick={(e) => reveal(e.detail === 0)} disabled={revealed}>
          {s('reveal')}
        </button>
      </div>
      <div className="std-actions" aria-hidden={!revealed}>
        <a className="btn" href={googleCalendarUrl(cal(main))} target="_blank" rel="noopener noreferrer" tabIndex={revealed ? 0 : -1}>
          {s('addGoogle')}
        </a>
        <button type="button" className="btn btn-quiet" onClick={downloadIcs} tabIndex={revealed ? 0 : -1}>
          {s('downloadIcs')}
        </button>
      </div>
    </div>
  );
}
