'use client';
/**
 * Scene 8 · Celebrations (STORYBOARD.md). One printed card per event the guest is invited to: a jharokha arch with a
 * double gold rule, the event's motif, emblem and border band, a foil date seal, fabric swatches, and posies spilling
 * over three edges. Mehendi and Sangeet carry shisha mirrors that glint; Reception's stars twinkle.
 * Reveal, once per card as it arrives: the frame draws down from the apex, the motif prints in, the posies bloom and a
 * foil sheen crosses the paper. Glints run only while the card is on screen. Reduced motion: drawn and still.
 */
import { useId, useRef, type CSSProperties } from 'react';
import type { WeddingEvent } from '@/content/types';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/motion';
import { Divider, scallop } from '../art/opening';
import { ArchRule, IconTime, IconVenue, PaisleyCorner, Posy } from '../art/ornaments';
import { Slot } from '../env';
import { useLang } from '../lang';
import type { SceneProps } from './placeholders';
import './cards.css';

const RING = scallop(50, 50, 46, 26, 3.6);
const NIGHT = new Set(['sangeet', 'reception']);
const MIRRORS = new Set(['mehendi', 'sangeet']);

/** A glint at a spot on the card (cqw), with its own delay so they never flash together. */
const glint = (x: number, y: number, d: number) => ({ '--x': `${x}cqw`, '--y': `${y}cqw`, '--d': `${d}s` }) as CSSProperties;

function Seal({ e }: { e: WeddingEvent }) {
  const { date } = useLang();
  const id = useId();
  return (
    <p className="seal" suppressHydrationWarning>
      <svg viewBox="0 0 100 100" aria-hidden>
        <defs>
          <linearGradient id={`${id}f`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8a6a2e" />
            <stop offset=".3" stopColor="#d9bf7a" />
            <stop offset=".52" stopColor="#a88a4c" />
            <stop offset=".74" stopColor="#f1e2b0" />
            <stop offset="1" stopColor="#8a6a2e" />
          </linearGradient>
        </defs>
        <path d={RING} fill={`url(#${id}f)`} />
        <circle cx="50" cy="50" r="38.5" fill="var(--seal-paper)" />
        <circle cx="50" cy="50" r="35" fill="none" stroke="#a8843f" strokeWidth=".8" strokeDasharray="1 2.6" strokeLinecap="round" />
      </svg>
      <span className="sr-only">{date(e.start, { weekday: 'long', day: 'numeric', month: 'long' })}</span>
      <span className="seal-txt" aria-hidden>
        <span className="seal-wd">{date(e.start, { weekday: 'short' })}</span>
        <span className="seal-d">{date(e.start, { day: 'numeric' })}</span>
        <span className="seal-m">{date(e.start, { month: 'short' })}</span>
      </span>
    </p>
  );
}

function EventCard({ e, flip }: { e: WeddingEvent; flip: boolean }) {
  const { t, s, date } = useLang();
  const time = (iso: string) => date(iso, { hour: 'numeric', minute: '2-digit' });
  const mirrors = MIRRORS.has(e.palette);
  const stars = e.palette === 'reception';
  const posy = (pos: string) => (
    <Slot id={NIGHT.has(e.palette) ? 'deco.posy-night' : 'deco.posy'} className={`posy ${pos}`}>
      <Posy kind={e.palette} className={`posy ${pos}`} />
    </Slot>
  );
  return (
    <article className="jh paper" data-palette={e.palette} data-flip={flip ? '' : undefined} aria-labelledby={`ev-${e.key}`}>
      <div className="jh-shadow" />
      <div className="jh-paper">
        <div className="jh-print">
          <div className="jh-motif" />
          <div className="jh-emblem" />
          {e.palette === 'haldi' && <div className="jh-splash" />}
        </div>
        <div className="jh-sheen" />
      </div>
      <div className="jh-frame" aria-hidden>
        <ArchRule className="jh-arch" />
        <div className="jh-rule" />
        <div className="jh-band jh-band-l" />
        <div className="jh-band jh-band-r" />
        <PaisleyCorner className="jh-corner jh-corner-l" />
        <PaisleyCorner className="jh-corner jh-corner-r" />
        {(mirrors || stars) && (
          <>
            <i className={`glint${stars ? ' star' : ''}`} style={glint(21, 19.5, 0)} />
            <i className={`glint${stars ? ' star' : ''}`} style={glint(79, 19.5, 1.7)} />
          </>
        )}
      </div>
      {posy('p-a')}
      {posy('p-b')}
      {posy('p-c')}
      <div className="jh-body">
        <Seal e={e} />
        <h3 id={`ev-${e.key}`} className="jh-title">
          {t(e.name)}
        </h3>
        {mirrors ? (
          <div className="shisha-rule" aria-hidden>
            <i className="glint" style={{ '--d': '0.6s' } as CSSProperties} />
            <i className="glint" style={{ '--d': '2.3s' } as CSSProperties} />
            <i className="glint" style={{ '--d': '1.2s' } as CSSProperties} />
          </div>
        ) : (
          <Divider className="jh-div" />
        )}
        <ul className="jh-facts">
          <li className="t-body" suppressHydrationWarning>
            <IconTime />
            <span>
              {time(e.start)} – {time(e.end)}
            </span>
          </li>
          <li className="t-body">
            <IconVenue />
            <span>
              {t(e.venue.name)}
              <small>{t(e.venue.address)}</small>
            </span>
          </li>
        </ul>
        {e.notes && <p className="t-body jh-note">{t(e.notes)}</p>}
        <div className="jh-dress">
          <p className="t-label">{s('dressCode')}</p>
          <ul className="chips" aria-hidden>
            {e.dressCode.swatches.map(({ c, fabric }) => (
              <li key={c} style={{ '--c': c } as CSSProperties}>
                <span className={`fab fab-${fabric}`} />
              </li>
            ))}
          </ul>
          <p className="t-body jh-note">{t(e.dressCode.note)}</p>
        </div>
      </div>
    </article>
  );
}

export default function Celebrations({ events }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);
  const { s } = useLang();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.jh', root.current).forEach((card) => {
          const q = gsap.utils.selector(card);
          const tl = gsap
            .timeline({ paused: true, defaults: { ease: 'power2.out' } })
            .fromTo(q('.jh-frame'), { clipPath: 'inset(-14% -8% 100% -8%)' }, { clipPath: 'inset(-14% -8% -8% -8%)', duration: 1.3, ease: 'power2.inOut' }, 0)
            .fromTo(q('.jh-print'), { opacity: 0 }, { opacity: 1, duration: 1.2 }, 0.25)
            .fromTo(q('.posy'), { scale: 0.35, rotate: -28, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 0.9, stagger: 0.14, ease: 'back.out(1.7)' }, 0.55)
            .fromTo(q('.jh-sheen'), { xPercent: -100, opacity: 1 }, { xPercent: 100, opacity: 1, duration: 1.5, ease: 'power1.inOut' }, 0.8);
          tl.eventCallback('onComplete', () => card.classList.remove('revealing')); // layers only while it plays
          ScrollTrigger.create({ trigger: card, start: 'top 80%', once: true, onEnter: () => (card.classList.add('revealing'), tl.play()) });
          ScrollTrigger.create({ trigger: card, start: 'top bottom', end: 'bottom top', toggleClass: 'live' });
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="cel">
      <h2 className="sh t-display">{s('celebrationsTitle')}</h2>
      {events.map((e, i) => (
        <EventCard key={e.key} e={e} flip={i % 2 === 1} />
      ))}
    </div>
  );
}
