'use client';
import { useEffect, useState, type ComponentType } from 'react';
import dynamic from 'next/dynamic';
import { wedding } from '@/content/wedding';
import type { Guest, Lang } from '@/content/types';
import { dirOf } from '@/lib/i18n';
import { useSmoothScroll } from '@/lib/motion';
import { isDark, type StopName } from '@/lib/theme';
import { EnvContext, type Env } from './env';
import { LangContext } from './lang';
import LightArc from './LightArc';
import Opening from './scenes/Opening';
import type { SceneProps } from './scenes/placeholders';
import './scenes/scenes.css';

// Scenes 4–13 are separate chunks: they're server-rendered, but hydrate on their own (React selective hydration),
// so the gate becomes interactive without waiting for code below the fold.
const Welcome = dynamic<SceneProps>(() => import('./scenes/Welcome'));
const Story = dynamic<SceneProps>(() => import('./scenes/Story'));
const SaveTheDate = dynamic<SceneProps>(() => import('./scenes/SaveTheDate'));
const Countdown = dynamic<SceneProps>(() => import('./scenes/Countdown'));
const Celebrations = dynamic<SceneProps>(() => import('./scenes/placeholders').then((m) => m.Celebrations));
const Venue = dynamic<SceneProps>(() => import('./scenes/placeholders').then((m) => m.Venue));
const Travel = dynamic<SceneProps>(() => import('./scenes/placeholders').then((m) => m.Travel));
const Blessings = dynamic<SceneProps>(() => import('./scenes/placeholders').then((m) => m.Blessings));
const Rsvp = dynamic<SceneProps>(() => import('./scenes/placeholders').then((m) => m.Rsvp));
const Finale = dynamic<SceneProps>(() => import('./scenes/placeholders').then((m) => m.Finale));

/**
 * Scene order and the light stop each scene sits in (STORYBOARD.md). The arc must be monotonic.
 * `bleed` scenes draw edge to edge (the desktop margins become garden) instead of inside the 430px column.
 */
const plan: { id: string; stop: StopName; minH: number; Body: ComponentType<SceneProps>; bleed?: boolean }[] = [
  { id: 'names', stop: 'dawn', minH: 100, Body: Opening, bleed: true },
  { id: 'welcome', stop: 'dawn', minH: 100, Body: Welcome },
  { id: 'story', stop: 'day', minH: 100, Body: Story, bleed: true },
  { id: 'save-the-date', stop: 'afternoon', minH: 110, Body: SaveTheDate },
  { id: 'countdown', stop: 'afternoon', minH: 80, Body: Countdown },
  { id: 'celebrations', stop: 'golden', minH: 200, Body: Celebrations },
  { id: 'venue', stop: 'dusk', minH: 100, Body: Venue },
  { id: 'travel', stop: 'dusk', minH: 150, Body: Travel },
  { id: 'blessings', stop: 'twilight', minH: 80, Body: Blessings },
  { id: 'rsvp', stop: 'twilight', minH: 150, Body: Rsvp },
  { id: 'finale', stop: 'night', minH: 150, Body: Finale },
];

export type GuestProps = Omit<Guest, 'slug' | 'shareTitle'>;

/**
 * The whole invitation. `guest` comes from a per-guest static page; without it, `?to=` personalises the greeting.
 * Until the gate opens, the root carries data-opening="closed" (CSS locks scroll) and every later scene is inert,
 * so keyboard focus can't wander behind the gate. unlockScroll() lifts both on the DOM directly.
 */
export default function Invitation({ guest, env }: { guest?: GuestProps; env: Env }) {
  const [lang, setLang] = useState<Lang>(guest?.lang ?? wedding.defaultLang);
  const [toName, setToName] = useState(guest?.name);

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const l = q.get('lang') as Lang | null;
    if (l && wedding.languages.includes(l)) setLang(l);
    const to = q.get('to')?.trim().slice(0, 60); // rendered as text by React, never as HTML
    if (!guest && to) setToName(to);
  }, [guest]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useSmoothScroll();

  const events = guest ? wedding.events.filter((e) => guest.events.includes(e.key)) : wedding.events;
  const main = events.find((e) => e.key === wedding.mainEventKey) ?? events[0];

  return (
    <EnvContext.Provider value={env}>
      <LangContext.Provider value={{ lang, setLang }}>
        <div className="inv" lang={lang} dir={dirOf(lang)} data-light={plan[0].stop} data-opening="closed">
          <LightArc />
          <main>
            {plan.map(({ id, stop, minH, Body, bleed }, i) => (
              <section
                key={id}
                id={id}
                data-stop={stop}
                // Text-free spacer where the light flips polarity; LightArc finishes the crossfade inside it.
                data-horizon={i > 0 && isDark(stop) !== isDark(plan[i - 1].stop) ? '' : undefined}
                data-bleed={bleed ? '' : undefined}
                inert={i > 0 || undefined}
                className="scene"
                style={{ minHeight: `${minH}svh` }}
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
