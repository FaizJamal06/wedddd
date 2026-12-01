'use client';
/**
 * Scene bodies for 8 and 11–13: real content, no motion yet. Each is replaced by its own scene component as it's built.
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

export function Venue({ main }: SceneProps) {
  const { t, s } = useLang();
  return (
    <div className="grid gap-4">
      <h2 className="sh t-display">{s('venueTitle')}</h2>
      <div className="card grid gap-1">
        <p className="t-heading">{t(main.venue.name)}</p>
        <p className="t-body">{t(main.venue.address)}</p>
      </div>
    </div>
  );
}

export function Blessings() {
  const { t, s } = useLang();
  return (
    <div className="grid gap-4">
      <h2 className="sh t-display">{s('blessingsTitle')}</h2>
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
      <h2 className="sh t-display">{s('rsvpTitle')}</h2>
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
