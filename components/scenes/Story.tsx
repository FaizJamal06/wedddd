'use client';
/**
 * Scene 5 · Our Story (STORYBOARD.md). The section pins and the chapters travel sideways, one screen of scroll per
 * chapter. Every effect is keyed to the pin's progress (chapter i is centred at i / (n − 1)) rather than to element
 * positions, so the same code runs in either direction: RTL simply travels the other way.
 * Reduced motion: no pin, the chapters stack vertically with everything visible (CSS).
 */
import { useRef, type CSSProperties } from 'react';
import { wedding } from '@/content/wedding';
import { ease, gsap, ScrollTrigger, useGSAP } from '@/lib/motion';
import { writeOn } from '@/lib/write';
import { Slot } from '../env';
import { useLang } from '../lang';
import { Keepsake, storyArt } from '../art/story';

const chapters = wedding.story;
const n = chapters.length;
const tilts = ['-2.5deg', '2deg', '-1.5deg', '2.5deg'];

export default function Story() {
  const root = useRef<HTMLDivElement>(null);
  const { t, s, lang } = useLang();

  useGSAP(
    () => {
      const el = root.current!;
      const mm = gsap.matchMedia(el);
      mm.add('(prefers-reduced-motion: no-preference)', (ctx: gsap.Context) => {
        if (n < 2) return;
        const pin = el.querySelector<HTMLElement>('.story-pin')!;
        const track = el.querySelector<HTMLElement>('.story-track')!;
        const panels = gsap.utils.toArray<HTMLElement>('.ch', el);
        const knots = gsap.utils.toArray<HTMLElement>('.knot', el);
        const sign = getComputedStyle(el).direction === 'rtl' ? 1 : -1;
        const step = 1 / (n - 1);
        // One panel per chapter: the full width on a phone, 520px on desktop (neighbours stay fully in view).
        const travel = () => panels[0].offsetWidth * (n - 1);
        const shown = new Set<number>();

        // Reveal timelines measure their titles, so they're built once the fonts are in, never mid-scroll.
        const reveals: gsap.core.Timeline[] = [];
        const build = (i: number) => {
          const p = panels[i];
          return gsap
            .timeline({ paused: true })
            .fromTo(p.querySelector('.ch-when'), { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: ease.settle })
            .add(writeOn(gsap, p.querySelector<HTMLElement>('.ch-title-text')!, p.querySelector<HTMLElement>('.ch-title')!, lang), 0.15)
            .fromTo(p.querySelector('.ch-cap'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: ease.settle }, 0.45);
        };
        const prebuild = ctx.add('prebuild', () => panels.forEach((_, i) => (reveals[i] ??= build(i)))); // tracked by the context, so it reverts too
        document.fonts.ready.then(() => prebuild());
        const reveal = (i: number) => {
          if (shown.has(i)) return;
          shown.add(i);
          (reveals[i] ??= build(i)).play();
        };

        /** A drift from −a to +a across panel i's time on screen, clipped to the pin's [0, 1]. */
        const drift = (target: Element | null, prop: 'x' | 'xPercent', a: number, i: number) => {
          if (!target) return;
          const from = i * step - step;
          const s0 = Math.max(0, from);
          const s1 = Math.min(1, from + 2 * step);
          const at = (u: number) => sign * -a + sign * 2 * a * ((u - from) / (2 * step));
          tl.fromTo(target, { [prop]: at(s0) }, { [prop]: at(s1), duration: s1 - s0 }, s0);
        };

        const tl = gsap.timeline({
          defaults: { ease: 'none', force3D: true },
          scrollTrigger: {
            trigger: pin,
            pin: true,
            // stable GPU layers for everything that moves, but only while the story is on screen
            toggleClass: { targets: el, className: 'live' },
            // When scrolling stops, settle on the nearest chapter: never rest between two half-visible polaroids.
            snap: { snapTo: 1 / (n - 1), inertia: false, directional: false, delay: 0.08, duration: { min: 0.25, max: 0.6 }, ease: 'power1.inOut' },
            start: 'top top',
            end: () => `+=${travel()}`, // exactly the horizontal travel: one scroll px per px moved
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.to(track, { x: () => sign * travel(), duration: 1 }, 0);
        tl.fromTo(el.querySelector('.thread-line'), { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);
        panels.forEach((p, i) => {
          drift(p.querySelector('.ph-art'), 'xPercent', 6, i); // the photo sits deeper than its frame
          drift(p.querySelector('.eph'), 'x', 60, i); // the keepsake floats nearer
          tl.to(knots[i], { scale: 1, backgroundColor: '#b89b5e', duration: 0.001 }, i * step);
          if (i > 0) tl.call(reveal, [i], i * step - step * 0.35);
        });
        // Chapter 1 is already on screen when the pin starts.
        ScrollTrigger.create({ trigger: el, start: 'top 65%', once: true, onEnter: () => reveal(0) });
      });
      // Later triggers (the light arc, further scenes) must account for the pin spacing just added.
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  );

  return (
    <div ref={root} className="story">
      <div className="story-pin">
        <h2 className="story-head t-label">{s('storyTitle')}</h2>
        <div className="story-track" style={{ '--n': n } as CSSProperties}>
          {chapters.map((c, i) => {
            const Art = storyArt[i % storyArt.length];
            return (
              <article key={c.slot} className="ch">
                <div className="ch-inner">
                  <figure className="polaroid" style={{ '--tilt': tilts[i % tilts.length] } as CSSProperties}>
                    <div className="ph">
                      <Slot id={c.slot} className="ph-art">
                        <div className="ph-art">
                          <Art />
                        </div>
                      </Slot>
                    </div>
                    <div className={`eph eph-${i % 4}`} aria-hidden>
                      <Keepsake i={i} />
                    </div>
                  </figure>
                  <div className="ch-text">
                    <p className="ch-when t-label">{t(c.when)}</p>
                    <h3 className="ch-title t-heading">
                      <span className="ch-title-text">{t(c.title)}</span>
                    </h3>
                    <p className="ch-cap t-body">{t(c.caption)}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="story-thread" aria-hidden>
          <span className="thread-line" />
          {chapters.map((c, i) => (
            <span key={c.slot} className="knot" style={{ insetInlineStart: `${(i / Math.max(1, n - 1)) * 100}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
