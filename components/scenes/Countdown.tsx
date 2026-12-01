'use client';
/**
 * Scene 7 · countdown (STORYBOARD.md). Split-flap digits that flip only when their own digit changes. The clock
 * ticks only while the scene is on screen and the tab is visible, re-syncing to the second when it resumes.
 * Screen readers get a polite summary that changes once a minute.
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/motion';
import { useLang } from '../lang';
import type { SceneProps } from './placeholders';

type Parts = { d: number; h: number; m: number; s: number };
const split = (ms: number): Parts => {
  const t = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(t / 86400), h: Math.floor(t / 3600) % 24, m: Math.floor(t / 60) % 60, s: t % 60 };
};
const pad = (n: number, len = 2) => String(n).padStart(len, '0');

/** One split-flap digit. The old digit's top half folds down, then the new digit's bottom half folds into place. */
function Flip({ value, animate }: { value: string; animate: boolean }) {
  const el = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);
  useLayoutEffect(() => {
    const from = prev.current;
    prev.current = value;
    if (from === value) return;
    const [, bottom, leafTop, leafBottom] = Array.from(el.current!.children) as HTMLElement[];
    bottom.textContent = from; // React already wrote `value` everywhere; the bottom keeps the old digit until the fold lands
    leafTop.textContent = from;
    if (!animate || prefersReducedMotion()) {
      bottom.textContent = value;
      return;
    }
    gsap
      .timeline({ onComplete: () => void ((bottom.textContent = value), gsap.set([leafTop, leafBottom], { autoAlpha: 0 })) })
      .set([leafTop, leafBottom], { autoAlpha: 1 })
      .fromTo(leafTop, { rotationX: 0 }, { rotationX: -90, duration: 0.28, ease: 'power2.in' })
      .fromTo(leafBottom, { rotationX: 90 }, { rotationX: 0, duration: 0.28, ease: 'power2.out' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return (
    <span ref={el} className="flip">
      <span className="f-top">{value}</span>
      <span className="f-bot">{value}</span>
      <span className="f-leaf f-top">{value}</span>
      <span className="f-leaf f-bot">{value}</span>
    </span>
  );
}

export default function Countdown({ main }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);
  const { s } = useLang();
  const [parts, setParts] = useState<Parts>({ d: 0, h: 0, m: 0, s: 0 });
  const [phase, setPhase] = useState<'before' | 'today' | 'after'>('before');
  const live = useRef(false); // the first sync from the server's 00s shouldn't flip every card

  useEffect(() => {
    const target = Date.parse(main.start);
    const end = Date.parse(main.end) + 12 * 3600e3; // "today" lasts until the morning after
    let timer = 0;
    let onScreen = false;
    const update = () => {
      const now = Date.now();
      if (now >= target) {
        setPhase(now < end ? 'today' : 'after');
        return false;
      }
      setParts(split(target - now));
      return true;
    };
    const tick = () => {
      timer = 0;
      if (!onScreen || document.hidden || !update()) return;
      timer = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 5); // land just after each second
    };
    const start = () => !timer && tick();
    const stop = () => {
      clearTimeout(timer);
      timer = 0;
    };
    update(); // correct values before it scrolls into view
    requestAnimationFrame(() => (live.current = true));
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    io.observe(root.current!);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);
    return () => {
      stop();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [main]);

  const groups = [
    ['days', pad(parts.d, Math.max(2, String(parts.d).length))],
    ['hours', pad(parts.h)],
    ['minutes', pad(parts.m)],
    ['seconds', pad(parts.s)],
  ] as const;
  const count = groups.reduce((n, [, v]) => n + v.length, 0);

  return (
    <div ref={root} className="cd">
      <h2 className="sh t-label">{s('countdownTitle')}</h2>
      {phase === 'before' ? (
        <>
          <div className="cd-row" style={{ '--count': count } as CSSProperties} aria-hidden>
            {groups.map(([unit, digits]) => (
              <div key={unit} className="cd-unit">
                <div className="cd-digits">
                  {digits.split('').map((ch, i) => (
                    <Flip key={i} value={ch} animate={live.current} />
                  ))}
                </div>
                <span className="t-label cd-label">{s(unit)}</span>
              </div>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {s('countdownAria', { d: String(parts.d), h: String(parts.h), m: String(parts.m) })}
          </p>
        </>
      ) : (
        <p className="t-display cd-done">{s(phase === 'today' ? 'todayWeCelebrate' : 'thankYou')}</p>
      )}
    </div>
  );
}
