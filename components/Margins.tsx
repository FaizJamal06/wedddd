'use client';
/**
 * Desktop only (≥ 1024px): the garden in the side margins, so the centred column never sits in a void.
 * A vine on each side grows downward as the page scrolls (its tip stays on screen), drifting up at half the
 * content's speed for parallax; blooms open as the vine reaches them; flower beds sit at the foot of each margin.
 * It fades in once the opening (which has its own full-width garden) scrolls away. Reduced motion: drawn and still.
 */
import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/motion';
import { Vine } from './art/margins';
import { Blooms } from './art/opening';

export default function Margins() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const el = root.current!;
        const vines = gsap.utils.toArray<HTMLElement>('.vine', el);
        const blooms = gsap.utils.toArray<SVGGElement>('.vine-bloom', el);
        gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, ease: 'none', scrollTrigger: { trigger: '#names', start: '30% top', end: '85% top', scrub: true } });
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: '#welcome',
              start: 'top bottom',
              end: 'max',
              scrub: 0.6,
              onUpdate: (self) => blooms.forEach((b) => b.classList.toggle('open', self.progress >= +(b.dataset.at ?? 1))),
            },
          })
          .fromTo(vines, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }, 0)
          .fromTo(vines, { yPercent: 0 }, { yPercent: -50 }, 0); // 200vh tall: drifts up one screen over the whole page
        ScrollTrigger.refresh();
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="margins" aria-hidden>
      {(['l', 'r'] as const).map((side) => (
        <div key={side} className={`margin margin-${side}`}>
          <Vine className="vine" />
          <Blooms className="margin-bed" />
        </div>
      ))}
    </div>
  );
}
