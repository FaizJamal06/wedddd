/**
 * npm run check: contrast of every light stop and event palette, plus the CSV parser.
 * Exits 1 on any failure. WCAG ratios depend only on colour, so they hold for every script (Latin,
 * Devanagari, Tamil, Arabic). Stroke thickness is handled by the per-script size/weight floors in globals.css.
 */
import assert from 'node:assert/strict';
import { arc, contrast, eventPalettes, foilInk, isDark, stops, type StopName } from '../lib/theme.ts';
import { parseCsv } from '../lib/csv.ts';
import { writingSteps } from '../lib/write.ts';
import { buildIcs, googleCalendarUrl, icsEscape, icsFold, utcStamp } from '../lib/calendar.ts';
import { GRID, markBrush } from '../lib/scratch.ts';

let fails = 0;
const need = (label: string, fg: string, bg: string, min: number) => {
  const r = contrast(fg, bg);
  if (r < min) fails++;
  console.log(`${r >= min ? 'ok  ' : 'FAIL'} ${r.toFixed(2).padStart(5)} ≥ ${min}  ${label}`);
};

console.log('— Light stops: text tokens over every sky colour of their own stop');
for (const [name, s] of Object.entries(stops) as [StopName, (typeof stops)[StopName]][]) {
  for (const role of ['fg', 'fgMuted', 'accent'] as const)
    s.sky.forEach((bg, i) => need(`${name}.${role} on sky[${i}] ${bg}`, s[role], bg, 4.5));
}

console.log('— Neighbours: during a crossfade, each scene\'s text also sits over the next/previous sky');
for (let i = 0; i < arc.length - 1; i++) {
  const [a, b] = [arc[i], arc[i + 1]];
  if (isDark(a) !== isDark(b)) {
    console.log(`flip ${a} → ${b}: crossfade runs over the text-free horizon spacer (LightArc), not checked`);
    continue;
  }
  for (const [txt, sky] of [[a, b], [b, a]] as const)
    for (const role of ['fg', 'fgMuted'] as const)
      stops[sky].sky.forEach((bg, j) => need(`${txt}.${role} on ${sky}.sky[${j}]`, stops[txt][role], bg, 4.5));
}

console.log('— Event cards');
for (const [name, p] of Object.entries(eventPalettes)) {
  need(`${name}.fg on tint`, p.fg, p.tint, 4.5);
  need(`${name}.accent on tint (headings ≥24px, ornaments)`, p.accent, p.tint, 3);
}

console.log('— Names foil (≥ 3:1, names are ≥ 52px) on every dawn sky colour');
for (const c of foilInk) stops.dawn.sky.forEach((bg, i) => need(`foil ${c} on dawn.sky[${i}]`, c, bg, 3));

console.log('— Handwriting steps');
{
  const steps = writingSteps([{ start: 10, end: 30 }, { start: 0, end: 10 }, { start: 28, end: 29 }, { start: 35, end: 80 }]);
  assert.equal(steps.length, 4);
  steps.reduce((prev, s) => (assert.ok(s.to >= prev, 'mask never moves backwards'), s.to), -Infinity);
  assert.ok(steps.at(-1)!.to >= 80, 'last letter fully revealed');
  const total = steps.reduce((t, s) => t + s.dur + s.pause, 0);
  assert.ok(total >= 0.85 - 1e-9 && total <= 1.3 + 1e-9, `duration clamped (${total})`);
  const long = writingSteps(Array.from({ length: 40 }, (_, i) => ({ start: i * 10, end: i * 10 + 9 })));
  assert.ok(Math.abs(long.reduce((t, s) => t + s.dur + s.pause, 0) - 1.3) < 1e-9, 'long names capped at 1.3 s');
  assert.equal(long.at(-1)!.pause, 0, 'no pause after the last letter');
  assert.deepEqual(writingSteps([]), []);
  console.log('ok   writingSteps');
}

console.log('— Calendar exports');
{
  assert.equal(utcStamp('2027-02-20T17:30:00+05:30'), '20270220T120000Z');
  assert.equal(icsEscape('a,b;c\\d\ne'), 'a\\,b\\;c\\\\d\\ne');
  const long = 'DESCRIPTION:' + 'पहनावा: पारंपरिक, लाल और सुनहरा। '.repeat(6);
  const folded = icsFold(long).split('\r\n');
  const enc = new TextEncoder();
  assert.ok(folded.length > 1, 'long line folds');
  folded.forEach((l, i) => assert.ok(enc.encode(l).length <= 75, `line ${i} ≤ 75 octets`));
  assert.ok(folded.slice(1).every((l) => l.startsWith(' ')), 'continuations start with a space');
  assert.equal(folded.map((l, i) => (i ? l.slice(1) : l)).join(''), long, 'unfolds back to the original');
  const ics = buildIcs(
    [{ uid: 'wedding@test', start: '2027-02-20T17:30:00+05:30', end: '2027-02-20T22:30:00+05:30', title: 'A & M, Wedding', location: 'Kesar Bagh', description: 'x', lat: 24.5, lng: 73.6 }],
    new Date('2026-12-01T00:00:00Z'),
  );
  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\n') && ics.endsWith('END:VCALENDAR\r\n'), 'CRLF framing');
  assert.ok(ics.includes('\r\nDTSTART:20270220T120000Z\r\nDTEND:20270220T170000Z\r\n'), 'UTC times');
  assert.ok(ics.includes('SUMMARY:A & M\\, Wedding'), 'escaped summary');
  assert.ok(!/[^\r]\n/.test(ics), 'no bare LF');
  const g = new URL(googleCalendarUrl({ uid: 'u', start: '2027-02-20T17:30:00+05:30', end: '2027-02-20T22:30:00+05:30', title: 'T', location: 'L', description: 'D' }));
  assert.equal(g.searchParams.get('dates'), '20270220T120000Z/20270220T170000Z');
  console.log('ok   calendar');
}

console.log('— Scratch coverage');
{
  const hit = new Uint8Array(GRID * GRID);
  assert.equal(markBrush(hit, 240, 240, 120, 120, 8), 4, 'a brush at a cell corner marks the 4 nearest centres (7.07px away)');
  assert.equal(markBrush(hit, 240, 240, 120, 120, 8), 0, 'cells are only counted once');
  const full = new Uint8Array(GRID * GRID);
  let n = 0;
  for (let y = 5; y < 240; y += 10) for (let x = 0; x <= 240; x += 6) n += markBrush(full, 240, 240, x, y, 14);
  assert.equal(n, GRID * GRID, 'a zig-zag over the whole card covers every cell');
  console.log('ok   markBrush');
}

console.log('— CSV parser');
assert.deepEqual(parseCsv('a,b\r\n"x, y","say ""hi"""\n\n'), [['a', 'b'], ['x, y', 'say "hi"']]);
assert.deepEqual(parseCsv('slug,name\nsharma,"Sharma\nFamily"'), [['slug', 'name'], ['sharma', 'Sharma\nFamily']]);
assert.deepEqual(parseCsv('a,,c'), [['a', '', 'c']]);
console.log('ok   parseCsv');

console.log(fails ? `\n${fails} contrast failure(s)` : '\nAll checks passed');
process.exit(fails ? 1 : 0);
