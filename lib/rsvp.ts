/**
 * The RSVP adapter (content `rsvp.kind`). sendRsvp resolves only when the reply is really stored: a 2xx from the
 * endpoint, or a saved localStorage entry for the offline `mock`. Anything else rejects, and the form says so;
 * success is never faked.
 */
import { wedding } from '@/content/wedding';

export interface RsvpData {
  name: string;
  attending: boolean;
  /** Event keys; empty when declining. */
  events: string[];
  /** Party size including the guest; 0 when declining. */
  party: number;
  /** Dietary chips, in English so the sheet reads the same whatever language the guest used. */
  diets: string[];
  dietNote: string;
  note: string;
  lang: string;
  /** The name on the invitation (guest page or ?to=), so a reply can be matched to its guest. */
  invitedAs: string;
  at: string;
}

export async function sendRsvp(data: RsvpData): Promise<void> {
  const { kind, endpoint } = wedding.rsvp;
  if (kind === 'mock') {
    await new Promise((r) => setTimeout(r, 700));
    localStorage.setItem(`rsvp:${data.invitedAs || data.name}`, JSON.stringify(data)); // throws (rejects) if storage is blocked
    return;
  }
  if (!endpoint) throw new Error(`rsvp.endpoint is required for "${kind}"`);
  const res = await fetch(endpoint, {
    method: 'POST',
    // Apps Script can't answer a CORS preflight, so the sheets adapter posts a "simple" text/plain request
    headers: kind === 'formspree' ? { 'Content-Type': 'application/json', Accept: 'application/json' } : { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`RSVP failed with ${res.status}`);
}
