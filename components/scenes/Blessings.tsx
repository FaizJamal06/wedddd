'use client';
/**
 * Scene 11 · Gifts & blessings (STORYBOARD.md). A red-and-gold shagun envelope with gota-patti trim and a wax seal.
 * As it arrives the seal lifts, the flap opens and the card rises out of it: the message, framed by a jasmine strand.
 * Below, a brass kalash between two diyas, and the family's seed blessings.
 * Reduced motion: the envelope is already open and the card out; the diyas are still.
 */
import { useRef } from 'react';
import { wedding } from '@/content/wedding';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/motion';
import { Diya, Envelope, Kalash } from '../art/keepsakes';
import { useLang } from '../lang';
import './closing.css';

const { initials } = wedding.couple;

export default function Blessings() {
  const root = useRef<HTMLDivElement>(null);
  const { t, s } = useLang();

  useGSAP(
    () => {
      ScrollTrigger.create({ trigger: root.current, start: 'top bottom', end: 'bottom top', toggleClass: 'live' }); // diyas flicker on screen
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('.env-flap', { zIndex: 3, transformPerspective: 900 });
        const tl = gsap
          .timeline({ paused: true })
          .fromTo('.env-seal', { scale: 1, autoAlpha: 1 }, { scale: 1.35, autoAlpha: 0, duration: 0.35, ease: 'power2.in' }, 0)
          .fromTo('.env-flap', { rotateX: 0 }, { rotateX: 180, duration: 0.8, ease: 'power2.inOut' }, 0.25)
          .set('.env-flap', { zIndex: 0 }, 0.65) // past 90°: the open flap goes behind the rising card
          .fromTo('.bl-card', { yPercent: 88 }, { yPercent: 0, duration: 1.1, ease: 'power2.out' }, 0.8);
        ScrollTrigger.create({ trigger: '.env', start: 'top 72%', once: true, onEnter: () => tl.play() });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="bl">
      <h2 className="sh t-display">{s('blessingsTitle')}</h2>
      <Envelope initials={initials} open className="bl-env">
        <div className="bl-card paper">
          <p className="bl-intro">{t(wedding.blessings.intro)}</p>
          <p className="bl-mono" aria-hidden>
            {initials[0]} · {initials[1]}
          </p>
        </div>
      </Envelope>
      <div className="bl-shrine" aria-hidden>
        <Diya />
        <Kalash className="bl-kalash" />
        <Diya />
      </div>
      <ul className="bl-seeds">
        {wedding.blessings.seeds.map((b, i) => (
          <li key={i} className="t-body">
            {t(b)}
          </li>
        ))}
      </ul>
    </div>
  );
}
