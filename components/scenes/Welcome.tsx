'use client';
/**
 * Scene 4 · personal welcome (STORYBOARD.md). "Dear {name}, you're part of our story…" lights up word by word as
 * it scrolls through, and a gold underline writes itself under the guest's name once it's half in view.
 * Words are split in React (by spaces, which every supported language uses), so no SplitText plugin is needed.
 * The greeting sits in a jharokha window of the card system: the ogee arch and double gold rule, paisley corners,
 * and a pale wash of paper behind the text.
 */
import { useRef } from 'react';
import { ease, gsap, prefersReducedMotion, useGSAP } from '@/lib/motion';
import { ArchRule, PaisleyCorner } from '../art/ornaments';
import { useLang } from '../lang';
import type { SceneProps } from './props';

const words = (text: string, key: string) =>
  text.split(/(\s+)/).map((w, i) => (!w || /^\s+$/.test(w) ? w : <span key={key + i} className="w">{w}</span>));

export default function Welcome({ toName }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);
  const { s, lang } = useLang();
  const name = toName ?? s('dearFallback');
  const [before, after = ''] = s('dear').split('{name}');

  useGSAP(
    () => {
      if (prefersReducedMotion()) return; // everything simply visible
      const el = root.current!;
      gsap.fromTo(
        el.querySelectorAll('.w, .wel-name'),
        { opacity: 0.15 },
        { opacity: 1, ease: 'none', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 72%', end: 'bottom 55%', scrub: 0.6 } },
      );
      gsap.fromTo(
        el.querySelector('.wel-line path'),
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 0.6, ease: ease.ink, scrollTrigger: { trigger: el.querySelector('.wel-name'), start: 'top 60%', once: true } },
      );
    },
    { scope: root, dependencies: [name, lang], revertOnUpdate: true },
  );

  return (
    <div ref={root} className="wel">
      <div className="wel-glass" aria-hidden />
      <div className="wel-frame" aria-hidden>
        <ArchRule className="wel-arch" />
        <div className="wel-rule" />
        <PaisleyCorner className="wel-corner wel-corner-l" />
        <PaisleyCorner className="wel-corner wel-corner-r" />
      </div>
      <p className="wel-text">
        {words(before, 'b')}
        {/* <bdi> keeps a Latin guest name from scrambling an RTL sentence and vice versa */}
        <bdi className="wel-name">
          {name}
          <svg className="wel-line" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden>
            <path d="M3 9C48 3 118 13 197 6" pathLength={1} />
          </svg>
        </bdi>
        {words(after, 'a')} {words(s('welcomeBody'), 'c')}
      </p>
    </div>
  );
}
