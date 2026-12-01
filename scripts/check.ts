/**
 * npm run check: contrast of every light stop and event palette, plus the CSV parser.
 * Exits 1 on any failure. WCAG ratios depend only on colour, so they hold for every script (Latin,
 * Devanagari, Tamil, Arabic). Stroke thickness is handled by the per-script size/weight floors in globals.css.
 */
import assert from 'node:assert/strict';
import { arc, contrast, eventPalettes, foilInk, isDark, mix, motifAlpha, scrim, seal, stops, type StopName } from '../lib/theme.ts';
import { parseCsv } from '../lib/csv.ts';
import { writingSteps } from '../lib/write.ts';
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
    // No spacer: text on both sides of the flip carries a halo of its own background (theme `scrim`).
    const over = (fg: string, bg: string) => {
      const mix = (i: number) => Math.round(parseInt(fg.slice(i, i + 2), 16) * scrim.alpha + parseInt(bg.slice(i, i + 2), 16) * (1 - scrim.alpha));
      return '#' + [1, 3, 5].map((i) => mix(i).toString(16).padStart(2, '0')).join('');
    };
    for (const [txt, sky] of [[a, b], [b, a]] as const) {
      const halo = isDark(txt) ? scrim.dark : scrim.light;
      for (const role of ['fg', 'fgMuted'] as const)
        stops[sky].sky.forEach((bg, j) => need(`${txt}.${role} + ${isDark(txt) ? 'dark' : 'light'} halo on ${sky}.sky[${j}] (flip)`, stops[txt][role], over(halo, bg), 4.5));
    }
    continue;
  }
  for (const [txt, sky] of [[a, b], [b, a]] as const)
    for (const role of ['fg', 'fgMuted'] as const)
      stops[sky].sky.forEach((bg, j) => need(`${txt}.${role} on ${sky}.sky[${j}]`, stops[txt][role], bg, 4.5));
}

console.log('— Event cards: every text role on both paper stops, plain and under the motif');
for (const [name, p] of Object.entries(eventPalettes)) {
  // plain paper, paper under the motif, and where the emblem (10%) crosses the motif
  for (const bg of p.paper.flatMap((c) => [c, mix(p.motif, c, motifAlpha), mix(p.motif, mix(p.motif, c, motifAlpha), 0.1)]))
    for (const role of ['fg', 'muted', 'ink', 'title'] as const) need(`${name}.${role} on ${bg}`, p[role], bg, 4.5);
}
for (const role of ['fg', 'ink'] as const) need(`seal.${role} on seal paper`, seal[role], seal.paper, 4.5);
for (const bg of ['#D9B86A', '#C49B48', '#E8CF8A', '#B8913F', '#C9A352']) need(`key tag ink on brass ${bg}`, '#2E2108', bg, 4.5);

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
