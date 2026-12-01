'use client';
/**
 * Scene 10 · Travel, stay & FAQ (STORYBOARD.md). The shuttle as an ivory boarding pass with a perforated stub and the
 * Udaipur stamp; the hotel as a brass key tag carrying the booking code; parking; then the FAQ, a printed panel whose
 * rows are divided by a garland cord and open with a lotus that blooms.
 * Reveal, once: the stamp lands, the key tag swings, the posies bloom. Reduced motion: still, and the FAQ snaps open.
 */
import { useRef, useState } from 'react';
import { wedding } from '@/content/wedding';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/motion';
import { BrassKey, IconBus, IconCar, IconPin, Lotus, PaisleyRule, Posy, UdaipurStamp } from '../art/ornaments';
import { Slot } from '../env';
import { useLang } from '../lang';
import './cards.css';

const { shuttle: sh, hotel, stay, parking } = wedding.travel;

/** Deterministic barcode: alternating bars and gaps of 1–4 units. */
const BARS = (() => {
  let x = 0;
  const bars = Array.from({ length: 35 }, (_, i) => {
    const w = 1 + ((i * 7 + (i % 5) * 3) % 4);
    const b = { x, w, on: i % 2 === 0 };
    x += w;
    return b;
  });
  return { width: x, bars: bars.filter((b) => b.on) };
})();

function Ticket() {
  const { t, s } = useLang();
  return (
    <article className="tk paper" aria-labelledby="tk-title">
      <div className="tk-shadow">
      <div className="tk-in">
        <div className="tk-main">
          <h3 id="tk-title" className="tk-head t-label">
            <IconBus />
            {t(sh.line)}
          </h3>
          <p className="tk-kind">{s('boardingPass')}</p>
          <div className="tk-route">
            <p>
              <span className="t-label">{s('from')}</span>
              <b>{t(sh.from)}</b>
              <span className="tk-sub">{t(sh.fromAlt)}</span>
            </p>
            <span className="tk-path" aria-hidden>
              <IconBus />
            </span>
            <p>
              <span className="t-label">{s('to')}</span>
              <b>{t(sh.to)}</b>
              <span className="tk-sub">{t(sh.toAlt)}</span>
            </p>
          </div>
          <dl className="tk-fields">
            <div>
              <dt className="t-label">{s('dates')}</dt>
              <dd>{t(sh.dates)}</dd>
            </div>
            <div>
              <dt className="t-label">{s('runs')}</dt>
              <dd>{t(sh.runs)}</dd>
            </div>
            <div className="wide">
              <dt className="t-label">
                <IconPin /> {s('pickup')}
              </dt>
              <dd>{t(sh.pickup)}</dd>
            </div>
          </dl>
        </div>
        <div className="tk-stub">
          <p>
            <span className="t-label">{s('admit')}</span>
            {t(sh.admit)}
          </p>
          <svg className="tk-bars" viewBox={`0 0 ${BARS.width} 30`} preserveAspectRatio="none" aria-hidden>
            {BARS.bars.map((b) => (
              <rect key={b.x} x={b.x} width={b.w} height="30" />
            ))}
          </svg>
        </div>
      </div>
      </div>
      <Slot id="deco.stamp" className="tk-stamp">
        <UdaipurStamp className="tk-stamp" />
      </Slot>
      <Slot id="deco.posy" className="posy p-c">
        <Posy kind="travel" className="posy p-c" />
      </Slot>
    </article>
  );
}

function KeyTag() {
  const { t, s } = useLang();
  return (
    <article className="kt paper" aria-labelledby="kt-title">
      <span className="kt-ring" aria-hidden />
      <BrassKey className="kt-key" />
      <div className="kt-shade">
        <div className="kt-tag">
          <h3 id="kt-title" className="t-label">
            {s('stay')}
          </h3>
          <p className="kt-name">{t(hotel.name)}</p>
          <p className="kt-code">
            <span className="t-label">{s('bookingCode')}</span>
            <b>{hotel.code}</b>
          </p>
          <p className="kt-held">{t(hotel.held)}</p>
        </div>
      </div>
    </article>
  );
}

function Faq() {
  const { t, s } = useLang();
  const [open, setOpen] = useState(-1);
  return (
    <section className="fa paper" aria-labelledby="faq-title">
      <Slot id="deco.posy" className="posy p-a">
        <Posy kind="travel" className="posy p-a" />
      </Slot>
      <h3 id="faq-title" className="sh sh-sub t-label">
        {s('faqTitle')}
      </h3>
      {wedding.faq.map((it, i) => (
        <div key={i} className={`fa-item${open === i ? ' open' : ''}`}>
          <h4 className="fa-h">
            <button type="button" id={`faq-q${i}`} className="fa-q" aria-expanded={open === i} aria-controls={`faq-a${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
              <Lotus />
              <span>{t(it.q)}</span>
            </button>
          </h4>
          <div
            className="fa-a"
            id={`faq-a${i}`}
            role="region"
            aria-labelledby={`faq-q${i}`}
            inert={open !== i || undefined}
            // the page below moved: re-measure every ScrollTrigger (light arc, margins) once the unfold settles
            onTransitionEnd={(ev) => ev.propertyName === 'grid-template-rows' && ScrollTrigger.refresh()}
          >
            <div>
              <p>{t(it.a)}</p>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

export default function Travel() {
  const root = useRef<HTMLDivElement>(null);
  const { t, s } = useLang();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const once = (trigger: string, build: (tl: ReturnType<typeof gsap.timeline>) => void) => {
          const tl = gsap.timeline({ paused: true });
          build(tl);
          ScrollTrigger.create({ trigger, start: 'top 78%', once: true, onEnter: () => tl.play() });
        };
        once('.tk', (tl) =>
          tl
            .fromTo('.tk-stamp', { scale: 1.7, rotate: 26, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 0.45, ease: 'back.out(2.2)' }, 0.2)
            .fromTo('.tk .posy', { scale: 0.35, rotate: -28, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 0.9, ease: 'back.out(1.7)' }, 0),
        );
        once('.kt', (tl) => tl.fromTo('.kt', { rotate: -7 }, { rotate: 0, duration: 1.8, ease: 'elastic.out(1, 0.32)' }));
        once('.fa', (tl) => tl.fromTo('.fa .posy', { scale: 0.35, rotate: -28, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 0.9, ease: 'back.out(1.7)' }));
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="travel">
      <h2 className="sh t-display">{s('travelTitle')}</h2>
      <Ticket />
      <PaisleyRule className="prule" />
      <KeyTag />
      <p className="t-body travel-note">{t(stay)}</p>
      <p className="t-body travel-note travel-park">
        <IconCar />
        <span>
          <b className="t-label">{s('parking')}</b> {t(parking)}
        </span>
      </p>
      <PaisleyRule className="prule" />
      <Faq />
    </div>
  );
}
