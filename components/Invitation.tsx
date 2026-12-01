'use client';
import { useEffect, useState, type ComponentType } from 'react';
import dynamic from 'next/dynamic';
import { wedding } from '@/content/wedding';
import type { Guest, Lang } from '@/content/types';
import { dirOf } from '@/lib/i18n';
import { ScrollTrigger, useSmoothScroll } from '@/lib/motion';
import { isDark, type StopName } from '@/lib/theme';
import { EnvContext, type Env } from './env';
import { LangContext } from './lang';
import LightArc from './LightArc';
import Margins from './Margins';
import Opening from './scenes/Opening';
import type { SceneProps } from './scenes/props';
import './scenes/scenes.css';

// Scenes 4–13 are separate chunks: they're server-rendered, but hydrate on their own (React selective hydration),
// so the gate becomes interactive without waiting for code below the fold.
const Welcome = dynamic<SceneProps>(() => import('./scenes/Welcome'));
const Story = dynamic<SceneProps>(() => import('./scenes/Story'));
const SaveTheDate = dynamic<SceneProps>(() => import('./scenes/SaveTheDate'));
const Countdown = dynamic<SceneProps>(() => import('./scenes/Countdown'));
const Celebrations = dynamic<SceneProps>(() => import('./scenes/Celebrations'));
const Venue = dynamic<SceneProps>(() => import('./scenes/Venue'));
const Travel = dynamic<SceneProps>(() => import('./scenes/Travel'));
const Blessings = dynamic<SceneProps>(() => import('./scenes/Blessings'));
const Rsvp = dynamic<SceneProps>(() => import('./scenes/Rsvp'));
const Finale = dynamic<SceneProps>(() => import('./scenes/Finale'));

/**
 * Scene order and the light stop each scene sits in (STORYBOARD.md). The arc must be monotonic.
 * Scenes are sized to their content plus the --space-section scale; only the opening fills a screen, and the pinned
 * story is as tall as its travel. `bleed` scenes draw edge to edge instead of inside the text column.
 */
const plan: { id: string; stop: StopName; Body: ComponentType<SceneProps>; bleed?: boolean }[] = [
  { id: 'names', stop: 'dawn', Body: Opening, bleed: true },
  { id: 'welcome', stop: 'dawn', Body: Welcome },
  { id: 'story', stop: 'day', Body: Story, bleed: true },
  { id: 'save-the-date', stop: 'afternoon', Body: SaveTheDate },
  { id: 'countdown', stop: 'afternoon', Body: Countdown },
  { id: 'celebrations', stop: 'golden', Body: Celebrations },
  { id: 'venue', stop: 'dusk', Body: Venue },
  { id: 'travel', stop: 'dusk', Body: Travel },
  { id: 'blessings', stop: 'twilight', Body: Blessings },
  { id: 'rsvp', stop: 'twilight', Body: Rsvp },
  { id: 'finale', stop: 'night', Body: Finale },
];

/** Sections next to a light/dark flip get text halos in their own polarity (globals.css, theme `scrim`). */
const scrimFor = (i: number) => {
  const flips = (a?: StopName, b?: StopName) => !!a && !!b && isDark(a) !== isDark(b);
  const stop = plan[i].stop;
  return flips(plan[i - 1]?.stop, stop) || flips(stop, plan[i + 1]?.stop) ? (isDark(stop) ? 'dark' : 'light') : undefined;
};

export type GuestProps = Omit<Guest, 'slug' | 'shareTitle'>;

/**
 * The whole invitation. `guest` comes from a per-guest static page; without it, `?to=` personalises the greeting.
 * Until the gate opens, the root carries data-opening="closed" (CSS locks scroll) and every later scene is inert,
 * so keyboard focus can't wander behind the gate. unlockScroll() lifts both on the DOM directly.
 */
export default function Invitation({ guest, env }: { guest?: GuestProps; env: Env }) {
  const [lang, setLang] = useState<Lang>(guest?.lang ?? wedding.defaultLang);
  const [toParam, setToParam] = useState<string>();

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const l = q.get('lang') as Lang | null;
    if (l && wedding.languages.includes(l)) setLang(l);
    const to = q.get('to')?.trim().slice(0, 60); // rendered as text by React, never as HTML
    if (!guest && to) setToParam(to);
  }, [guest]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useSmoothScroll();

  // Off-screen sections stop painting (globals.css .inv.cv): every main frame re-layerizes the whole document, and
  // with 11 sections that cost most of each frame at 4× CPU. Switched on only after a real layout, so each section
  // keeps its measured height (contain-intrinsic-size: auto); ScrollTrigger re-measures if a section's size changes.
  useEffect(() => {
    const inv = document.querySelector<HTMLElement>('.inv')!;
    let t = 0;
    const ro = new ResizeObserver(() => {
      clearTimeout(t);
      t = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    let alive = true;
    document.fonts.ready.then(() =>
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (!alive) return;
          inv.classList.add('cv');
          ro.observe(inv.querySelector('main')!);
        }),
      ),
    );
    return () => {
      alive = false;
      clearTimeout(t);
      ro.disconnect();
    };
  }, []);

  // The guest's name in their own script while the page is in their language, the Latin display name otherwise.
  const toName = guest ? (guest.nameLocal && lang === guest.lang ? guest.nameLocal : guest.name) : toParam;
  const events = guest ? wedding.events.filter((e) => guest.events.includes(e.key)) : wedding.events;
  const main = events.find((e) => e.key === wedding.mainEventKey) ?? events[0];

  return (
    <EnvContext.Provider value={env}>
      <LangContext.Provider value={{ lang, setLang }}>
        <div className="inv" lang={lang} dir={dirOf(lang)} data-light={plan[0].stop} data-opening="closed">
          <LightArc />
          <Margins />
          <main>
            {plan.map(({ id, stop, Body, bleed }, i) => (
              <section
                key={id}
                id={id}
                data-stop={stop}
                data-scrim={scrimFor(i)}
                data-bleed={bleed ? '' : undefined}
                inert={i > 0 || undefined}
                className="scene"
              >
                {bleed ? (
                  <Body events={events} main={main} toName={toName} />
                ) : (
                  <div className="stage">
                    <Body events={events} main={main} toName={toName} />
                  </div>
                )}
              </section>
            ))}
          </main>
        </div>
      </LangContext.Provider>
    </EnvContext.Provider>
  );
}
