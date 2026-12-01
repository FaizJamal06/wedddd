/**
 * npm run translations → TRANSLATIONS.md: every localised string in content/wedding.ts, side by side with English.
 * Regenerate after editing content; review status lives in the table's last column, so fill it in after regenerating.
 */
import fs from 'node:fs';
import { wedding } from '../content/wedding.ts';
import { parseCsv } from '../lib/csv.ts';

type Row = { where: string; en: string; hi?: string; ta?: string; ar?: string };
const rows: Row[] = [];

/** Every object with an `en` string is a localised field. */
function walk(v: unknown, where: string) {
  if (Array.isArray(v)) return v.forEach((x, i) => walk(x, `${where}[${i}]`));
  if (!v || typeof v !== 'object') return;
  const o = v as Record<string, unknown>;
  if (typeof o.en === 'string') return void rows.push({ ...(o as Omit<Row, 'where'>), where });
  for (const [k, x] of Object.entries(o)) walk(x, where ? `${where}.${k}` : k);
}
walk(wedding, '');

const cell = (s = '') => s.replace(/\|/g, '\\|').replace(/\n/g, ' ') || '— (falls back to English)';
const table = (lang: 'hi' | 'ta' | 'ar') =>
  [`| # | Where | English | ${lang} | Reviewed |`, '|---|---|---|---|---|', ...rows.map((r, i) => `| ${i + 1} | \`${r.where}\` | ${cell(r.en)} | ${cell(r[lang])} | |`)].join('\n');

function guestTable(): string {
  const [header = [], ...rows] = parseCsv(fs.readFileSync('content/guests.csv', 'utf8'));
  const col = (n: string) => header.map((h) => h.trim().toLowerCase()).indexOf(n);
  const [iSlug, iLang, iName, iLocal] = ['slug', 'lang', 'display_name', 'display_name_local'].map(col);
  return [
    '| Guest | lang | display_name | display_name_local | Reviewed |',
    '|---|---|---|---|---|',
    ...rows.map((r) => `| \`${r[iSlug]}\` | ${r[iLang] || '—'} | ${cell(r[iName])} | ${r[iLocal] ? cell(r[iLocal]) : '— (uses display_name)'} | ${r[iLang] === 'ar' ? '⚠ native review' : ''} |`),
  ].join('\n');
}

const md = `# Translations

Generated from \`content/wedding.ts\` by \`npm run translations\`. Don't edit the tables by hand: fix the content, then regenerate.
${rows.length} localised strings.

| Language | Status |
|---|---|
| Hindi (hi) | Owner reviewing |
| Tamil (ta) | Owner reviewing |
| **Arabic (ar)** | **⚠ Needs review by a native Arabic speaker before anything is sent.** Machine-drafted placeholder copy; also check that names (آراف, ميرا) are transliterated the way the families want. |

## Guest names in their own script (content/guests.csv)

Used in localised text (the welcome greeting and its underline) whenever the page is in that guest's language; the Latin display name is used otherwise.

${guestTable()}

## ⚠ Arabic: needs native review

${table('ar')}

## Hindi

${table('hi')}

## Tamil

${table('ta')}
`;

fs.writeFileSync('TRANSLATIONS.md', md);
console.log(`TRANSLATIONS.md: ${rows.length} strings`);
