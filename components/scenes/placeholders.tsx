'use client';
/**
 * Scene bodies for 8–13: real content, no motion yet. Each is replaced by its own scene component as it's built.
 * They exist so the light arc, tokens, fonts and guest filtering can be checked end to end now.
 */
import { wedding } from '@/content/wedding';
import type { WeddingEvent } from '@/content/types';
import { useLang } from '../lang';

export interface SceneProps {
  /** Only the events this guest is invited to (all of them on the main page). */
  events: WeddingEvent[];
  /** The event Save the Date, the countdown and the venue point at: the main event, or the guest's first one. */
  main: WeddingEvent;
  toName?: string;
}

const { initials } = wedding.couple;





export function Celebrations({ events }: SceneProps) {
  const { t, s, date } = useLang();
  return (
    <div className="grid gap-5">
      <h2 className="t-display">{s('celebrationsTitle')}</h2>
      {events.map((e) => (
        <article key={e.key} data-palette={e.palette} className="card grid gap-1">
          <h3 className="t-heading" style={{ color: 'var(--ev-accent)' }}>
            {t(e.name)}
          </h3>
          <p className="t-body" suppressHydrationWarning>
            {date(e.start, { weekday: 'long', day: 'numeric', month: 'long' })} ·{' '}
            {date(e.start, { hour: 'numeric', minute: '2-digit' })}
          </p>
          <p className="t-body">{t(e.venue.name)}</p>
          <p className="t-body opacity-90">
            <span className="t-label" style={{ color: 'inherit' }}>
              {s('dressCode')}
            </span>{' '}
            {t(e.dressCode.note)}
          </p>
        </article>
      ))}
    </div>
  );
}

export function Venue({ main }: SceneProps) {
  const { t, s } = useLang();
  return (
    <div className="grid gap-4">
      <h2 className="t-display">{s('venueTitle')}</h2>
      <div className="card grid gap-1">
        <p className="t-heading">{t(main.venue.name)}</p>
        <p className="t-body">{t(main.venue.address)}</p>
      </div>
    </div>
  );
}

export function Travel() {
  const { t, s } = useLang();
  const rows = [
    ['stay', wedding.travel.stay],
    ['gettingThere', wedding.travel.gettingThere],
    ['parking', wedding.travel.parking],
  ] as const;
  return (
    <div className="grid gap-4">
      <h2 className="t-display">{s('travelTitle')}</h2>
      {/* The last screen before the dusk → twilight flip keeps its text on cards (DESIGN.md §3). */}
      <div className="card grid gap-4">
        {rows.map(([k, body]) => (
          <div key={k}>
            <h3 className="t-label">{s(k)}</h3>
            <p className="t-body">{t(body)}</p>
          </div>
        ))}
      </div>
      <div className="card grid gap-2">
        <h3 className="t-label">{s('faqTitle')}</h3>
        {wedding.faq.map((f, i) => (
          <details key={i}>
            <summary className="t-body cursor-pointer py-2 font-medium">{t(f.q)}</summary>
            <p className="t-body pb-2">{t(f.a)}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

export function Blessings() {
  const { t, s } = useLang();
  return (
    <div className="grid gap-4">
      <h2 className="t-display">{s('blessingsTitle')}</h2>
      <p className="t-body">{t(wedding.blessings.intro)}</p>
      {wedding.blessings.seeds.map((b, i) => (
        <p key={i} className="t-body t-muted italic">
          {t(b)}
        </p>
      ))}
    </div>
  );
}

export function Rsvp({ events }: SceneProps) {
  const { t, s } = useLang();
  return (
    <div className="grid gap-4">
      <h2 className="t-display">{s('rsvpTitle')}</h2>
      <ul className="t-body grid gap-1">
        {events.map((e) => (
          <li key={e.key}>{t(e.name)}</li>
        ))}
      </ul>
    </div>
  );
}

export function Finale() {
  const { s } = useLang();
  return (
    <div className="grid justify-items-center gap-6 text-center">
      <p className="t-display">{s('finaleLine')}</p>
      <p className="t-display text-accent" aria-hidden>
        {initials[0]} · {initials[1]}
      </p>
    </div>
  );
}
