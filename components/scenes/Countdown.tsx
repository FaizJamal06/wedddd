'use client';
/**
 * Scene 7 · countdown (STORYBOARD.md). A carved wooden panel like a railway departure board: brass-and-ivory
 * split-flap tiles that flip only when their own digit changes, a brass destination plate, diyas flickering on the
 * sill, and a gold arc around the arch that fills from the day the invitations went out to the day itself.
 * Under it, a line that changes as the day comes closer. The clock ticks only while the scene is on screen and the
 * tab is visible, re-syncing to the second when it resumes. Screen readers get a polite summary once a minute.
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { wedding } from '@/content/wedding';
import type { UiKey } from '@/content/types';
import { gsap, prefersReducedMotion } from '@/lib/motion';
import { Diya } from '../art/keepsakes';
import { ogee } from '../art/ornaments';
import { useLang } from '../lang';
import type { SceneProps } from './props';

/** The panel is 100 × 74 (cqw); the arc runs up the left side, over the ogee arch, down the right. */
const ARC = `M2.2 72V22${ogee(2.2, 97.8, 2.2, 22)}V72`;

/** The line under the board, by whole days left. */
const lineFor = (d: number): UiKey => (d >= 60 ? 'cdFar' : d >= 30 ? 'cdMonths' : d >= 8 ? 'cdWeeks' : d >= 2 ? 'cdSleeps' : 'cdSoon');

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
  const { s, t } = useLang();
  const [parts, setParts] = useState<Parts>({ d: 0, h: 0, m: 0, s: 0 });
  const [progress, setProgress] = useState(0); // 0 → 1 from sentOn to the day, to 3 decimals so it rarely re-renders
  const [shown, setShown] = useState(false); // the arc fills once, when the panel first comes into view
  const [phase, setPhase] = useState<'before' | 'today' | 'after'>('before');
  const live = useRef(false); // the first sync from the server's 00s shouldn't flip every card

  useEffect(() => {
    const target = Date.parse(main.start);
    const from = Date.parse(wedding.saveTheDate.sentOn);
    const end = Date.parse(main.end) + 12 * 3600e3; // "today" lasts until the morning after
    let timer = 0;
    let onScreen = false;
    const update = () => {
      const now = Date.now();
      setProgress(Math.round(Math.min(1, Math.max(0, (now - from) / (target - from))) * 1000) / 1000);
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
      root.current?.classList.toggle('live', onScreen); // diyas flicker only on screen
      if (onScreen) setShown(true);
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
      <div className="cd-panel">
        <div className="cd-shadow" />
        <div className="cd-wood" />
        <svg className="cd-arc" viewBox="0 0 100 74" preserveAspectRatio="none" aria-hidden>
          <path className="cd-track" d={ARC} pathLength={1} />
          <path className="cd-prog" d={ARC} pathLength={1} style={{ strokeDashoffset: shown ? 1 - progress : 1 }} />
        </svg>
        <p className="cd-plate">
          {t(main.name)} · {t(wedding.saveTheDate.city)}
        </p>
        <div className="cd-board">
          {phase === 'before' ? (
            <div className="cd-row" style={{ '--count': count } as CSSProperties} aria-hidden>
              {groups.map(([unit, digits]) => (
                <div key={unit} className="cd-unit">
                  <div className="cd-digits">
                    {digits.split('').map((ch, i) => (
                      <Flip key={i} value={ch} animate={live.current} />
                    ))}
                  </div>
                  <span className="cd-label">{s(unit)}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="cd-done">{s(phase === 'today' ? 'todayWeCelebrate' : 'thankYou')}</p>
          )}
        </div>
        <Diya className="cd-diya cd-diya-l" />
        <Diya className="cd-diya cd-diya-r" />
      </div>
      {phase === 'before' && (
        <>
          {/* only once the clock has synced, so the server's zeros never say "almost time" */}
          <p className="t-body cd-line">{progress > 0 ? s(lineFor(parts.d)) : ' '}</p>
          <p className="sr-only" aria-live="polite">
            {s('countdownAria', { d: String(parts.d), h: String(parts.h), m: String(parts.m) })}
          </p>
        </>
      )}
    </div>
  );
}
