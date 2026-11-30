/** Build-time only (reads the filesystem). Server components and generateStaticParams use it. */
import fs from 'node:fs';
import path from 'node:path';
import { parseCsv } from './csv';
import { wedding } from '@/content/wedding';
import type { Guest, Lang } from '@/content/types';

/**
 * Reads content/guests.csv (slug,name,events, optional share_title and lang). `events` is `all` or keys
 * joined with `|`. `share_title` is the link-preview title; empty falls back to `name`.
 * Bad rows throw, so a typo fails the build instead of shipping a broken guest page.
 */
export function loadGuests(): Guest[] {
  const file = path.join(process.cwd(), 'content', 'guests.csv');
  const [header = [], ...rows] = parseCsv(fs.readFileSync(file, 'utf8'));
  const cols = header.map((h) => h.trim().toLowerCase());
  const [iSlug, iName, iEvents, iLang, iShare] = ['slug', 'name', 'events', 'lang', 'share_title'].map((c) => cols.indexOf(c));
  if (iSlug < 0 || iName < 0 || iEvents < 0) throw new Error('guests.csv: header must include slug,name,events');

  const keys = wedding.events.map((e) => e.key);
  const seen = new Set<string>();
  return rows.map((r, i) => {
    const fail = (msg: string) => new Error(`guests.csv line ${i + 2}: ${msg}`);
    const slug = (r[iSlug] ?? '').trim();
    const name = (r[iName] ?? '').trim();
    const rawEvents = (r[iEvents] ?? '').trim();
    const lang = (iLang >= 0 ? (r[iLang] ?? '').trim() : '') || undefined;

    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) throw fail(`slug "${slug}" must be lowercase letters, digits and dashes`);
    if (seen.has(slug)) throw fail(`duplicate slug "${slug}"`);
    seen.add(slug);
    if (!name) throw fail('name is empty');
    const events = rawEvents === 'all' ? keys : rawEvents.split('|').map((s) => s.trim()).filter(Boolean);
    const unknown = events.filter((k) => !keys.includes(k));
    if (!events.length || unknown.length) throw fail(`events must be "all" or any of ${keys.join('|')} (got "${rawEvents}")`);
    if (lang && !wedding.languages.includes(lang as Lang)) throw fail(`lang "${lang}" is not one of ${wedding.languages.join(', ')}`);
    const shareTitle = (iShare >= 0 ? (r[iShare] ?? '').trim() : '') || name;
    return { slug, name, shareTitle, events, lang: lang as Lang | undefined };
  });
}

/** The guest's own preview image once teaser/ has rendered it, the generic one until then. */
export const ogImageFor = (slug: string): string =>
  fs.existsSync(path.join(process.cwd(), 'public', 'og', `${slug}.jpg`)) ? `/og/${slug}.jpg` : '/og/default.jpg';
