/**
 * Print ornaments for the card sections (DESIGN.md §6b): the jharokha arch, paisley corners and rules, the lotus,
 * posies, line icons, the brass key, the Udaipur stamp, and every pattern tile (per-event motifs, border bands,
 * emblems, toran, rosette, rangoli). All drawn in code and deterministic, so server and client agree.
 * Decorative throughout: every export is aria-hidden; the text beside it carries the meaning.
 * Tiles reach CSS as custom properties through ornamentCss(), which the root layout injects once.
 */
import { useId } from 'react';
import type { PaletteKey } from '@/lib/theme';
import { LATTICE, marigold, ogee, svgUrl, TORAN } from './opening';

export { ogee };

const f = (n: number) => n.toFixed(2);
const p = (x: number, y: number) => `${f(x)} ${f(y)}`;
const rad = (deg: number) => (deg * Math.PI) / 180;
const svg = (attrs: string, body: string) => svgUrl(`<svg xmlns='http://www.w3.org/2000/svg' ${attrs}>${body}</svg>`);

/* ---------- Jharokha arch ---------- */

/** Arch box: 100 wide, ARCH_H tall, springing at ARCH_S. cards.css uses the same numbers in cqw (100cqw = card width). */
const ARCH_H = 30;
const ARCH_S = 22;
const ARCH_MASK = svg(`viewBox='0 0 100 ${ARCH_H}'`, `<path d='M0 ${ARCH_H}V${ARCH_S}${ogee(0, 100, 0, ARCH_S)}V${ARCH_H}Z'/>`);

/** The double rule around the arch, with a kalash finial. Its straight ends overlap the CSS side rules. */
export function ArchRule({ className }: { className?: string }) {
  const end = ARCH_H + 1;
  return (
    <svg className={className} viewBox={`0 0 100 ${ARCH_H}`} overflow="visible" aria-hidden>
      <g fill="none" stroke="currentColor">
        <path d={`M3.5 ${end}V${ARCH_S}${ogee(3.5, 96.5, 5, ARCH_S)}V${end}`} vectorEffect="non-scaling-stroke" />
        <path d={`M5 ${end}V${ARCH_S}${ogee(5, 95, 7, ARCH_S)}V${end}`} vectorEffect="non-scaling-stroke" />
      </g>
      <g transform="translate(50 0)">
        <path d="M0-1.2c-1.6 0-2.6-1-2.6-2.3s1.2-2.1 2.6-2.1 2.6.8 2.6 2.1-1 2.3-2.6 2.3z" fill="currentColor" />
        <path d="M-1.6-5.8h3.2M0-6v-2.4" stroke="currentColor" strokeWidth=".5" />
        <circle cy="-9" r=".9" fill="currentColor" />
      </g>
    </svg>
  );
}

/* ---------- Paisley ---------- */

/** One kalka, body bottom-left, tip curling up-right, in a 36×40 box. */
const KALKA = 'M4 25C4 17 9 13 15 12C22 11 27 8 30 4C33 7 33 12 29 15C27 17 26 20 26 25C26 31 21 36 15 36C9 36 4 31 4 25Z';
const SPRIG_LEAF = 'M0 0c3-4 9-4.6 12-1.6c-3.4 3.6-9 4.2-12 1.6z';

/** Corner piece inside a double-ruled frame: a kalka in the inner corner with a leafy scroll along each rule.
 *  Drawn for bottom-left; mirror with CSS. */
export function PaisleyCorner({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth=".9" strokeLinecap="round">
        <path d="M31 50c7 1 12-3 19-2c4 .6 6 2.4 9 1" />
        <path d="M14 33c-1-7 3-12 2-19c-.6-4-2.4-6-1-9" />
      </g>
      <g fill="currentColor">
        <path d={SPRIG_LEAF} transform="translate(39 49.6) rotate(-28)" />
        <path d={SPRIG_LEAF} transform="translate(50 48) rotate(26) scale(.8)" />
        <path d={SPRIG_LEAF} transform="translate(14.4 25) rotate(-62)" />
        <path d={SPRIG_LEAF} transform="translate(16 14) rotate(-116) scale(.8)" />
        <circle cx="60.5" cy="48.4" r="1.3" />
        <circle cx="15.6" cy="3.4" r="1.3" />
      </g>
      <g transform="translate(9 17)">
        <path d={KALKA} fill="var(--ev-accent, #b07a0e)" fillOpacity=".16" stroke="currentColor" strokeWidth="1.1" />
        <path d={KALKA} fill="none" stroke="var(--ev-accent, #b07a0e)" strokeWidth="1.4" transform="translate(15 25) scale(.58) translate(-15 -25)" />
        <circle cx="15" cy="26" r="1.7" fill="currentColor" />
        {[0, 1, 2, 3, 4, 5].map((k) => {
          const a = 2.2 + k * 0.42;
          return <circle key={k} cx={f(15 + 14.5 * Math.cos(a))} cy={f(25 + 14.5 * Math.sin(a))} r=".85" fill="currentColor" />;
        })}
      </g>
    </svg>
  );
}

/** Divider: two kalkas flanking a dot, rules tapering away. currentColor. */
export function PaisleyRule({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 28" aria-hidden>
      <path d="M8 16H78M142 16H212" stroke="currentColor" strokeWidth=".9" strokeLinecap="round" />
      <circle cx="6" cy="16" r="1.4" fill="currentColor" />
      <circle cx="214" cy="16" r="1.4" fill="currentColor" />
      <g transform="translate(83 0) scale(.66)">
        <path d={KALKA} fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="15" cy="26" r="2.4" fill="currentColor" />
      </g>
      <g transform="translate(137 0) scale(-.66 .66)">
        <path d={KALKA} fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="15" cy="26" r="2.4" fill="currentColor" />
      </g>
      <path d="M110 10l3.4 6-3.4 6-3.4-6z" fill="currentColor" />
    </svg>
  );
}

/* ---------- Lotus (FAQ marker) ---------- */

const PETAL = 'M20 31C15.5 25 15.5 15 20 8C24.5 15 24.5 25 20 31Z';
/** Petals fan out from the base as --open goes 0 → 1 (cards.css, .lotus). */
export function Lotus({ className }: { className?: string }) {
  return (
    <svg className={`lotus ${className ?? ''}`} viewBox="0 0 40 40" aria-hidden>
      {[-52, 52, -27, 27].map((a) => (
        <path key={a} className="lotus-p" d={PETAL} style={{ ['--a' as string]: `${a}deg` }} />
      ))}
      <path className="lotus-p lotus-c" d={PETAL} />
      <path d="M9 33.5q11 4 22 0" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- Line icons (24×24, currentColor) ---------- */

const icon = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export function IconTime({ className }: { className?: string }) {
  return (
    <svg className={className} {...icon} aria-hidden>
      <circle cx="12" cy="13.5" r="8" />
      <path d="M10 3.2h4M12 3.2v2.3M12 13.5V9M12 13.5l3 2" />
      {[0, 90, 180, 270].map((a) => (
        <circle key={a} cx={f(12 + 5.8 * Math.sin(rad(a)))} cy={f(13.5 - 5.8 * Math.cos(rad(a)))} r=".55" fill="currentColor" stroke="none" />
      ))}
    </svg>
  );
}

/** A chhatri: the domed pavilion of Rajasthan. */
export function IconVenue({ className }: { className?: string }) {
  return (
    <svg className={className} {...icon} aria-hidden>
      <path d="M12 1.8v2M6.5 9.5C6.5 6 9 4 12 4s5.5 2 5.5 5.5zM4 9.5h16M6.5 9.5v10M17.5 9.5v10M9.5 19.5v-4a2.5 2.5 0 0 1 5 0v4M3.5 19.5h17M5 22h14" />
    </svg>
  );
}

export function IconBus({ className }: { className?: string }) {
  return (
    <svg className={className} {...icon} aria-hidden>
      <path d="M3 17V8.5C3 6.5 4.5 5 6.5 5h11C19.5 5 21 6.5 21 8.5V17zM3 12h18M8 5v7M14 5v7M3 17h18" />
      <circle cx="7.5" cy="17.5" r="1.8" fill="var(--paper, #fff)" />
      <circle cx="16.5" cy="17.5" r="1.8" fill="var(--paper, #fff)" />
    </svg>
  );
}

export function IconPin({ className }: { className?: string }) {
  return (
    <svg className={className} {...icon} aria-hidden>
      <path d="M12 21.5s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0c0 5 6.5 11 6.5 11z" />
      <circle cx="12" cy="10.5" r="2.2" />
    </svg>
  );
}

export function IconCar({ className }: { className?: string }) {
  return (
    <svg className={className} {...icon} aria-hidden>
      <path d="M3 16.5v-4l2.2-5h13.6l2.2 5v4zM3 12.5h18M7 9.5h10" />
      <circle cx="7.5" cy="16.5" r="1.9" fill="var(--paper, #fff)" />
      <circle cx="16.5" cy="16.5" r="1.9" fill="var(--paper, #fff)" />
    </svg>
  );
}

/* ---------- Brass room key ---------- */

/** An old brass key: a lotus-cut bow, a long shank, a toothed bit. 132×48. */
export function BrassKey({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg className={className} viewBox="0 0 132 48" aria-hidden>
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0d58e" />
          <stop offset=".45" stopColor="#b8913f" />
          <stop offset=".6" stopColor="#d9b866" />
          <stop offset="1" stopColor="#8a6a2e" />
        </linearGradient>
      </defs>
      <g fill={`url(#${id}b)`} stroke="#6e5524" strokeWidth=".8">
        <path
          fillRule="evenodd"
          d="M24 6a18 18 0 1 1 0 36a18 18 0 1 1 0-36zM24 15c3 3 3 8 0 11c-3-3-3-8 0-11zM15 24c3-3 8-3 11 0c-3 3-8 3-11 0zM33 24c-3-3-8-3-11 0c3 3 8 3 11 0zM24 33c3-3 3-8 0-11c-3 3-3 8 0 11z"
        />
        <path d="M41 21h70v6H41z" />
        <path d="M44 18h5v12h-5zM104 27h4v9h4v-5h4v8h-12z M116 21h6v6h-6z" />
      </g>
    </svg>
  );
}

/* ---------- Posies (spill over card edges) ---------- */

const LEAF = 'M0 0c7-9 21-11 30-4c-9 9-23 10-30 4z';
const BUD = 'M0 0c2.5 1.7 2.7 5.8 0 8.3c-2.7-2.5-2.5-6.6 0-8.3z';

const rose = (x: number, y: number, r: number, [outer, inner, line]: readonly string[]) =>
  `<circle cx='${x}' cy='${y}' r='${r}' fill='${outer}'/><circle cx='${x}' cy='${y}' r='${f(r * 0.66)}' fill='${inner}'/>` +
  `<path d='M${f(x - r * 0.32)} ${y}a${f(r * 0.32)} ${f(r * 0.32)} 0 1 1 ${f(r * 0.46)} ${f(r * 0.22)}M${f(x - r * 0.62)} ${f(y - r * 0.1)}a${f(r * 0.6)} ${f(r * 0.6)} 0 0 1 ${f(r * 0.9)} ${f(-r * 0.46)}' fill='none' stroke='${line}' stroke-width='1.3' stroke-linecap='round'/>`;
const jasmine = (x: number, y: number, r: number) =>
  [0, 72, 144, 216, 288]
    .map((a) => `<ellipse cx='${x}' cy='${f(y - r * 0.52)}' rx='${f(r * 0.3)}' ry='${f(r * 0.56)}' fill='#fbf6ea' stroke='#d8cbb0' stroke-width='.6' transform='rotate(${a} ${x} ${y})'/>`)
    .join('') + `<circle cx='${x}' cy='${y}' r='${f(r * 0.2)}' fill='#e8c07a'/>`;

const ROSES = {
  magenta: ['#b8336a', '#d6608f', '#7e1e4a'],
  red: ['#a3232a', '#c8474c', '#6a1414'],
  white: ['#eee4d2', '#fbf6ec', '#bfae8e'],
} as const;
type Bloom = 'm' | 'j' | keyof typeof ROSES;
const bloom = (k: Bloom, x: number, y: number, r: number) => (k === 'm' ? marigold(x, y, r) : k === 'j' ? jasmine(x, y, r) : rose(x, y, r, ROSES[k]));

export type PosyKind = PaletteKey | 'travel';
const POSY_MIX: Record<PosyKind, { blooms: Bloom[]; bud: string }> = {
  haldi: { blooms: ['m', 'm', 'm', 'm'], bud: '#e08a1e' },
  mehendi: { blooms: ['m', 'j', 'm', 'j'], bud: '#e08a1e' },
  sangeet: { blooms: ['magenta', 'm', 'magenta', 'magenta'], bud: '#c2386f' },
  wedding: { blooms: ['red', 'm', 'm', 'red'], bud: '#b3262b' },
  reception: { blooms: ['j', 'white', 'j', 'white'], bud: '#efe6d6' },
  travel: { blooms: ['m', 'j', 'm', 'red'], bud: '#e08a1e' },
};
/** Positions in a 100×100 box, centred so CSS can drop the centre on a corner and let half of it spill. */
const POSY = {
  leaves: [-160, -122, -84, -44, -8, 30, 104, 142, 66].map((a, i) => [a, 0.8 + (i % 3) * 0.14] as const),
  flowers: [
    [44, 55, 14],
    [60, 44, 11],
    [59, 62, 8.5],
    [38, 39, 7.5],
  ] as const,
  buds: [-100, 170, 20].map((a) => [50 + 36 * Math.cos(rad(a)), 50 + 36 * Math.sin(rad(a))] as const),
  jasmine: [-60, 124, -140, 52].map((a) => [50 + 37 * Math.cos(rad(a)), 50 + 37 * Math.sin(rad(a)), a + 90] as const),
};

export function Posy({ kind, className }: { kind: PosyKind; className?: string }) {
  const mix = POSY_MIX[kind];
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden>
      {POSY.leaves.map(([a, s], i) => (
        <path key={i} d={LEAF} fill={i % 2 ? '#6f7f5c' : '#55633f'} transform={`translate(${f(50 + 7 * Math.cos(rad(a)))} ${f(50 + 7 * Math.sin(rad(a)))}) rotate(${a}) scale(${s})`} />
      ))}
      {POSY.jasmine.map(([x, y, a], i) => (
        <path key={i} d={BUD} fill="#fbf5e6" stroke="#cfc2a3" strokeWidth=".6" transform={`translate(${f(x)} ${f(y)}) rotate(${a})`} />
      ))}
      {POSY.buds.map(([x, y], i) => (
        <circle key={i} cx={f(x)} cy={f(y)} r="4" fill={mix.bud} />
      ))}
      {POSY.flowers.map(([x, y, r], i) => (
        <g key={i} dangerouslySetInnerHTML={{ __html: bloom(mix.blooms[i], x, y, r) }} />
      ))}
    </svg>
  );
}

/* ---------- Udaipur postage stamp ---------- */

/** Lake Pichola at dawn with the palace and its chhatris, on a perforated stamp. 100×124. */
export function UdaipurStamp({ className }: { className?: string }) {
  const id = useId();
  const holes = [
    ...Array.from({ length: 11 }, (_, i) => [4 + i * 9.2, 0]),
    ...Array.from({ length: 11 }, (_, i) => [4 + i * 9.2, 124]),
    ...Array.from({ length: 14 }, (_, i) => [0, 4 + i * 9]),
    ...Array.from({ length: 14 }, (_, i) => [100, 4 + i * 9]),
  ];
  return (
    <svg className={className} viewBox="0 0 100 124" aria-hidden>
      <defs>
        <mask id={`${id}m`}>
          <rect width="100" height="124" fill="#fff" />
          {holes.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.6" fill="#000" />
          ))}
        </mask>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3c99b" />
          <stop offset="1" stopColor="#f8e6c8" />
        </linearGradient>
        <clipPath id={`${id}c`}>
          <rect x="9" y="9" width="82" height="88" />
        </clipPath>
      </defs>
      <g mask={`url(#${id}m)`}>
        <rect width="100" height="124" fill="#fdf8ec" />
        <g clipPath={`url(#${id}c)`}>
          <rect x="9" y="9" width="82" height="88" fill={`url(#${id}s)`} />
          <circle cx="68" cy="34" r="9" fill="#f0a64a" />
          <path d="M9 62q14-12 26-4t24-2t32 4V97H9z" fill="#c9a27a" opacity=".55" />
          <path d="M16 70V55h10v-5h12v5h12v-8h12v8h10v-4h10v19z" fill="#fbf3e2" stroke="#7a5f2a" strokeWidth=".8" />
          {[
            [21, 55, 3.4],
            [32, 50, 4],
            [56, 47, 4.4],
            [77, 51, 3.4],
          ].map(([x, y, r]) => (
            <g key={x} fill="#fbf3e2" stroke="#7a5f2a" strokeWidth=".8">
              <path d={`M${x - r} ${y}a${r} ${r} 0 0 1 ${r * 2} 0z`} />
              <path d={`M${x} ${y - r}v-2.4`} />
            </g>
          ))}
          <g fill="#7a5f2a">
            {[19, 24, 29, 34, 39, 44, 49, 54, 59, 64, 69, 74, 79].map((x) => (
              <path key={x} d={`M${x} 67v-4a1.2 1.2 0 0 1 2.4 0v4z`} />
            ))}
          </g>
          <rect x="9" y="70" width="82" height="27" fill="#6f9fa0" />
          <path d="M16 70h70" stroke="#fbf3e2" strokeWidth="1" opacity=".7" />
          <g stroke="#fbf3e2" strokeLinecap="round" opacity=".55">
            <path d="M20 75h14M42 75h20M68 75h12M26 80h10M48 80h14M30 85h8M54 85h6" />
          </g>
          <path d="M60 89q6 3 12 0z" fill="#3e4a36" />
          <path d="M66 89v-5l3 4" fill="none" stroke="#3e4a36" strokeWidth=".7" />
        </g>
        <rect x="9" y="9" width="82" height="88" fill="none" stroke="#7a5f2a" strokeWidth=".8" />
        <text x="50" y="110" textAnchor="middle" fontSize="8.5" letterSpacing="2.2" fill="#3e4a36" fontWeight="600" fontFamily="var(--ff-fraunces), serif">
          UDAIPUR
        </text>
        <text x="86" y="19" textAnchor="end" fontSize="7" fill="#7a5f2a" fontWeight="600" fontFamily="var(--ff-fraunces), serif">
          2027
        </text>
      </g>
    </svg>
  );
}

/* ---------- Pattern pieces (strings for data-URI tiles) ---------- */

const sun = (cx: number, cy: number, r: number, ink: string) =>
  `<circle cx='${cx}' cy='${cy}' r='${r}' fill='none' stroke='${ink}' stroke-width='1.2'/>` +
  Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    const [r1, r2] = [r + 2.5, r + (i % 2 ? 5 : 7.5)];
    return `<path d='M${p(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a))}L${p(cx + r2 * Math.cos(a), cy + r2 * Math.sin(a))}' stroke='${ink}' stroke-width='1.1' stroke-linecap='round'/>`;
  }).join('');
const rosette = (cx: number, cy: number, r: number, ink: string) =>
  Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return `<circle cx='${f(cx + r * Math.cos(a))}' cy='${f(cy + r * Math.sin(a))}' r='${f(r * 0.55)}' fill='none' stroke='${ink}' stroke-width='1'/>`;
  }).join('') + `<circle cx='${cx}' cy='${cy}' r='${f(r * 0.4)}' fill='${ink}'/>`;
const petals = (n: number, r0: number, r1: number, w: number, ink: string, sw = 1.3, rot = 0) =>
  Array.from({ length: n }, (_, i) => {
    const m = (r0 + r1) / 2;
    return `<path d='M0 ${-r0}C${w} ${-m} ${w} ${-m} 0 ${-r1}C${-w} ${-m} ${-w} ${-m} 0 ${-r0}Z' fill='none' stroke='${ink}' stroke-width='${sw}' transform='rotate(${f(rot + (i * 360) / n)})'/>`;
  }).join('');
const dotRing = (r: number, ink: string, gap = 5) => `<circle r='${r}' fill='none' stroke='${ink}' stroke-width='1.2' stroke-dasharray='.1 ${gap}' stroke-linecap='round'/>`;
const star4 = (x: number, y: number, s: number, fill: string) =>
  `<path d='M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z' fill='${fill}'/>`;
const bandhani = (cx: number, cy: number, ink: string) =>
  `<circle cx='${cx}' cy='${cy}' r='1.1' fill='${ink}'/>` +
  [
    [3.4, 0],
    [-3.4, 0],
    [0, 3.4],
    [0, -3.4],
  ]
    .map(([dx, dy]) => `<circle cx='${cx + dx}' cy='${cy + dy}' r='1.6' fill='none' stroke='${ink}' stroke-width='1'/>`)
    .join('');
const kalka = (x: number, y: number, s: number, ink: string) =>
  `<path d='${KALKA}' fill='none' stroke='${ink}' stroke-width='${f(1.2 / s)}' transform='translate(${x} ${y}) scale(${s})'/>`;

/** Big line mandala; the heading rangoli and the Mehendi emblem. */
const mandala = (ink: string) =>
  `<circle r='18' fill='none' stroke='${ink}' stroke-width='1.3'/>${rosette(0, 0, 9, ink)}${petals(8, 22, 46, 11, ink)}${petals(16, 48, 62, 5, ink, 1.1, 11.25)}${dotRing(68, ink)}${petals(16, 72, 96, 9, ink, 1.2)}`;

/* Per-event motif tiles, shown at --ev-motif-alpha. */
const MOTIF: Record<PaletteKey, { img: string; size: string }> = {
  mehendi: {
    img: `${svg("width='28' height='28'", bandhani(7, 7, '#4F5E2A') + bandhani(21, 21, '#4F5E2A'))}, ${svg("width='84' height='84'", `<g transform='translate(21 21) scale(.2)'>${mandala('#4F5E2A')}</g>${kalka(50, 46, 0.7, '#4F5E2A')}`)}`,
    size: '28px 28px, 84px 84px',
  },
  haldi: { img: svg("width='64' height='64'", sun(16, 16, 4.5, '#6a4208') + rosette(48, 48, 6, '#6a4208')), size: '56px 56px' },
  sangeet: {
    img: `${svg("width='26' height='26'", bandhani(6.5, 6.5, '#A3285F') + bandhani(19.5, 19.5, '#A3285F'))}, ${svg("width='78' height='78'", kalka(10, 8, 0.6, '#A3285F') + kalka(48, 46, 0.6, '#A3285F'))}`,
    size: '26px 26px, 78px 78px',
  },
  wedding: {
    img: svg(
      "width='36' height='36'",
      `<path d='M18 0L36 18L18 36L0 18Z' fill='none' stroke='#E3BF6E' stroke-width='.7'/><path d='M14.4 21.2c0-3.4 2.8-5.4 6-4.8c-1.2 1.2-1.2 2.8 0 4c.8 1.6-.4 3.6-2.8 3.6c-1.8 0-3.2-1.2-3.2-2.8z' fill='#E3BF6E'/><circle cx='0' cy='0' r='1.3' fill='#E3BF6E'/><circle cx='36' cy='0' r='1.3' fill='#E3BF6E'/><circle cx='0' cy='36' r='1.3' fill='#E3BF6E'/><circle cx='36' cy='36' r='1.3' fill='#E3BF6E'/>`,
    ),
    size: '36px 36px',
  },
  reception: {
    img: svg(
      "width='72' height='72'",
      star4(14, 16, 4.5, '#E8D9B5') + star4(50, 30, 2.6, '#E8D9B5') + star4(30, 56, 3.2, '#E8D9B5') + `<circle cx='62' cy='60' r='1' fill='#E8D9B5'/><circle cx='38' cy='10' r='.8' fill='#E8D9B5'/><circle cx='6' cy='44' r='.8' fill='#E8D9B5'/>`,
    ),
    size: '72px 72px',
  },
};

/* Border bands: a vertical strip just inside each side rule (14px wide, repeat-y). */
const BAND: Record<PaletteKey, { img: string; h: number }> = {
  haldi: {
    img: svg("width='14' height='26'", `<path d='M7 0V26' stroke='#8a6a2e' stroke-width='.7'/>${marigold(7, 8, 4.4)}<path d='M7 19c2.4-1.6 5-1.2 6 .4c-2.2 1.4-4.4 1.2-6-.4zM7 19c-2.4-1.6-5-1.2-6 .4c2.2 1.4 4.4 1.2 6-.4z' fill='#6f7f5c'/>`),
    h: 26,
  },
  mehendi: {
    img: svg(
      "width='14' height='36'",
      `<path d='M7 0c5 6 5 12 0 18s-5 12 0 18' fill='none' stroke='#4F5E2A' stroke-width='1.1'/><path d='M10.6 9c1.4-2.6 3-3.4 3.4-3.2c-.2 1.8-1.4 3.2-3.4 3.2zM3.4 27c-1.4-2.6-3-3.4-3.4-3.2c.2 1.8 1.4 3.2 3.4 3.2z' fill='#4F5E2A'/><circle cx='3' cy='9' r='.9' fill='#4F5E2A'/><circle cx='11' cy='27' r='.9' fill='#4F5E2A'/>`,
    ),
    h: 36,
  },
  sangeet: {
    img: svg(
      "width='14' height='22'",
      `<defs><radialGradient id='g' cx='.35' cy='.3' r='.8'><stop offset='0' stop-color='#ffffff'/><stop offset='.4' stop-color='#dfe5ea'/><stop offset='1' stop-color='#8f9aa3'/></radialGradient></defs><circle cx='7' cy='8' r='4' fill='url(#g)'/><circle cx='7' cy='8' r='5.6' fill='none' stroke='#A3285F' stroke-width='1' stroke-dasharray='1.4 1.2'/><circle cx='7' cy='18.5' r='1' fill='#A3285F'/>`,
    ),
    h: 22,
  },
  wedding: {
    img: svg("width='14' height='14'", `<path d='M0 0h3l9 7l-9 7H0z' fill='#D2AE62'/><path d='M0 3.4h2l4.4 3.6L2 10.6H0z' fill='#661313'/>`),
    h: 14,
  },
  reception: {
    img: svg("width='14' height='30'", `<path d='M7 0V30' stroke='#C9AE72' stroke-width='.6'/>${star4(7, 15, 4, '#C9AE72')}`),
    h: 30,
  },
};

const MOTIF_INK: Record<PaletteKey, string> = { mehendi: '#4F5E2A', haldi: '#6a4208', sangeet: '#A3285F', wedding: '#E3BF6E', reception: '#E8D9B5' };

/* Emblems: one large line drawing per event, faint behind the event name. viewBox -100..100. */
const EMBLEM_VIEW = "viewBox='-100 -100 200 200'";
const EMBLEM: Record<PaletteKey, (ink: string) => string> = {
  haldi: (ink) => `${sun(0, 0, 30, ink)}${rosette(0, 0, 14, ink)}${petals(16, 46, 92, 9, ink, 1.4)}${dotRing(97, ink)}`,
  mehendi: (ink) => mandala(ink),
  sangeet: (ink) =>
    `<circle r='22' fill='none' stroke='${ink}' stroke-width='1.4'/><circle r='27' fill='none' stroke='${ink}' stroke-width='1.2' stroke-dasharray='3 2.4'/>` +
    Array.from({ length: 8 }, (_, i) => {
      const a = rad(i * 45);
      const [x, y] = [48 * Math.cos(a), 48 * Math.sin(a)];
      return `<circle cx='${f(x)}' cy='${f(y)}' r='9' fill='none' stroke='${ink}' stroke-width='1.3'/><circle cx='${f(x)}' cy='${f(y)}' r='12.5' fill='none' stroke='${ink}' stroke-width='1' stroke-dasharray='2.4 2'/>`;
    }).join('') +
    petals(8, 62, 92, 12, ink, 1.3, 22.5) +
    dotRing(96, ink),
  wedding: (ink) =>
    `<g fill='none' stroke='${ink}' stroke-width='1.6' stroke-linejoin='round'><path d='M-84 72h168M-76 82h152M-68 92h136'/><path d='M-62 72V-14M-54 72V-14M54 72V-14M62 72V-14M-24 72V-6M-18 72V-6M18 72V-6M24 72V-6'/><path d='M-74 -14h148M-70 -22h140'/><path d='M-60 -22C-60 -62 -30 -80 0 -82C30 -80 60 -62 60 -22'/><path d='M-60 -6q19 22 38 0q22 24 44 0q19 22 38 0'/><path d='M0 -82v-6M-7 -88h14l-2 -6h-10z'/><circle cx='0' cy='-98' r='3'/></g>`,
  reception: (ink) =>
    `<g fill='none' stroke='${ink}' stroke-width='1.6' stroke-linejoin='round'><path d='M0 -100V-72M-22 -72h44l-8 -10h-28z'/><path d='M-34 -64C-46 -22 -46 18 -34 54H34C46 18 46 -22 34 -64Z'/><path d='M-17 -64C-24 -22 -24 18 -17 54M0 -64V54M17 -64C24 -22 24 18 17 54M-42 -20h84M-42 16h84'/><path d='M-24 54h48l-6 12h-36zM0 66v24'/></g>` +
    star4(-72, -50, 9, ink) +
    star4(70, -34, 6, ink) +
    star4(-60, 62, 6, ink) +
    star4(66, 72, 8, ink),
};

/** B's rangoli rosette, the accent above every section heading. */
const ROSETTE = svg(
  "viewBox='-50 -50 100 100'",
  Array.from({ length: 16 }, (_, i) => `<path d='M0-30C5-36 5-43 0-49C-5-43-5-36 0-30Z' fill='#fff8e6' stroke='#b5651d' stroke-width='1.6' transform='rotate(${i * 22.5})'/>`).join('') +
    Array.from({ length: 8 }, (_, i) => `<path d='M0-27C7-31 8-38 0-44C-8-38-7-31 0-27Z' fill='#a3285f' transform='rotate(${i * 45 + 22.5})'/>`).join('') +
    `<circle r='30' fill='#fff8e6' stroke='#4f5e2a' stroke-width='3'/><circle r='18' fill='#e08a1e'/><circle r='9' fill='#a3285f'/><circle r='3.6' fill='#fff8e6'/>`,
);

/** Garland cord for the FAQ dividers: a marigold bead and a jasmine pair per repeat. */
const GARLAND = svg(
  "width='30' height='14'",
  `<path d='M0 7H30' stroke='#8a6a2e' stroke-width='.8'/>${marigold(8, 7, 4.4)}<path d='M20 7c1.8-1.2 4.4-1.2 5.6 0c-1.2 1.2-3.8 1.2-5.6 0z' fill='#fbf5e6' stroke='#cfc2a3' stroke-width='.5'/>`,
);

/** Brocade buti for fabric chips. */
const BUTI = svg(
  "width='12' height='12'",
  `<g fill='#f1d58a' fill-opacity='.85'><path d='M3 5.4c0-1.7 1.4-2.7 3-2.4c-.6.6-.6 1.4 0 2c.4.8-.2 1.8-1.4 1.8C3.7 6.8 3 6.2 3 5.4z'/><circle cx='9' cy='9' r='.9'/><circle cx='0' cy='12' r='.7'/><circle cx='12' cy='0' r='.7'/></g>`,
);

/** A turmeric splash: one wobbly blot and its droplets (Haldi only). */
const SPLASH = (() => {
  const pts = Array.from({ length: 64 }, (_, i) => {
    const a = (i / 64) * Math.PI * 2;
    const r = 30 + 5 * Math.sin(3 * a) + 3.5 * Math.sin(5 * a + 1) + 2.4 * Math.sin(11 * a + 2) + (i % 9 === 0 ? 9 : 0);
    return p(60 + r * Math.cos(a), 60 + r * Math.sin(a));
  });
  const drops = [
    [104, 30, 4],
    [18, 96, 3],
    [100, 98, 2.4],
    [22, 22, 2],
    [110, 64, 1.6],
  ]
    .map(([x, y, r]) => `<circle cx='${x}' cy='${y}' r='${r}'/>`)
    .join('');
  return svg("viewBox='0 0 120 120' fill='#e3a21a'", `<path d='M${pts.join('L')}Z'/>${drops}`);
})();

/** Pinking-shear edge for fabric chips, as a clip-path polygon (7 teeth a side). */
const PINKED = (() => {
  const n = 7;
  const d = 5;
  const side = (from: [number, number], to: [number, number], inward: [number, number]) =>
    Array.from({ length: n * 2 }, (_, i) => {
      const t = i / (n * 2);
      const k = i % 2 ? d : 0;
      return `${f(from[0] + (to[0] - from[0]) * t + inward[0] * k)}% ${f(from[1] + (to[1] - from[1]) * t + inward[1] * k)}%`;
    });
  return `polygon(${[...side([0, 0], [100, 0], [0, 1]), ...side([100, 0], [100, 100], [-1, 0]), ...side([100, 100], [0, 100], [0, -1]), ...side([0, 100], [0, 0], [1, 0])].join(',')})`;
})();

/** The paisley rule under every section heading (the PaisleyRule drawing, in decorative gold). */
const PRULE = (() => {
  const k = (tf: string) => `<g transform='${tf}'><path d='${KALKA}' fill='none' stroke='#A8843F' stroke-width='1.5'/><circle cx='15' cy='26' r='2.4' fill='#A8843F'/></g>`;
  return svg(
    "viewBox='0 0 220 28'",
    `<path d='M8 16H78M142 16H212' stroke='#A8843F' stroke-width='1.1' stroke-linecap='round'/><circle cx='6' cy='16' r='1.5' fill='#A8843F'/><circle cx='214' cy='16' r='1.5' fill='#A8843F'/>${k('translate(83 0) scale(.66)')}${k('translate(137 0) scale(-.66 .66)')}<path d='M110 10l3.4 6-3.4 6-3.4-6z' fill='#A8843F'/>`,
  );
})();

/** Gota-patti ribbon as a border-image source (slice 12): gold ribbon, leaf appliqué on the edges, flowers in the corners. */
const GOTA = (() => {
  const leaf = (x: number, y: number, a: number) =>
    `<g transform='translate(${x} ${y}) rotate(${a})'><ellipse rx='4.6' ry='2.2' fill='#f7e6a8' stroke='#9c762a' stroke-width='.5'/><path d='M-3.6 0H3.6' stroke='#b8913f' stroke-width='.5'/></g>`;
  const flower = (x: number, y: number) =>
    [45, 135].map((a) => `<ellipse cx='${x}' cy='${y}' rx='4.4' ry='1.9' fill='#f7e6a8' transform='rotate(${a} ${x} ${y})'/>`).join('') + `<circle cx='${x}' cy='${y}' r='1.6' fill='#b3262b'/>`;
  return svg(
    "width='36' height='36'",
    `<path d='M0 0H36V36H0ZM12 12V24H24V12Z' fill-rule='evenodd' fill='#d6b15a'/><path d='M1 1H35V35H1ZM11 11H25V25H11Z' fill='none' stroke='#7a5a1c' stroke-width='.8'/>` +
      leaf(18, 6, 0) + leaf(18, 30, 0) + leaf(6, 18, 90) + leaf(30, 18, 90) + flower(6, 6) + flower(30, 6) + flower(6, 30) + flower(30, 30),
  );
})();

/** A jasmine strand as a border-image source (slice 10): buds strung along each edge, a flower at each corner. */
const JASMINE = (() => {
  const bud = (x: number, y: number, a: number) =>
    `<ellipse cx='${x}' cy='${y}' rx='1.9' ry='3.7' fill='#fbf6ea' stroke='#c9b994' stroke-width='.5' transform='rotate(${a} ${x} ${y})'/>`;
  const flower = (x: number, y: number) =>
    [0, 72, 144, 216, 288].map((a) => `<ellipse cx='${x}' cy='${y - 2.4}' rx='1.5' ry='2.6' fill='#fffaf0' stroke='#c9b994' stroke-width='.4' transform='rotate(${a} ${x} ${y})'/>`).join('') +
    `<circle cx='${x}' cy='${y}' r='1' fill='#e3b765'/>`;
  return svg(
    "width='30' height='30'",
    `<path d='M5 5H25V25H5Z' fill='none' stroke='#6f7f5c' stroke-width='.8'/>` +
      bud(12.5, 5, -14) + bud(17.5, 5, 14) + bud(12.5, 25, 14) + bud(17.5, 25, -14) + bud(5, 12.5, 76) + bud(5, 17.5, 104) + bud(25, 12.5, 104) + bud(25, 17.5, 76) +
      flower(5, 5) + flower(25, 5) + flower(5, 25) + flower(25, 25),
  );
})();

/** A carved stone rosette in gold line, like the gate's (Save the Date frame corners). */
const CARVED = svg(
  "viewBox='-12 -12 24 24'",
  `<g fill='none' stroke='#d8b778' stroke-width='1'><circle r='10.5'/>${Array.from({ length: 8 }, (_, i) => `<ellipse cy='-6' rx='2' ry='4.2' transform='rotate(${i * 45})'/>`).join('')}</g><circle r='1.8' fill='#d8b778'/>`,
);

/**
 * Every tile as CSS custom properties: page-wide ones on :root, per-event ones on [data-palette]. Injected once by
 * the root layout. `slots` are the asset files present at build (ASSETS.md); a generated toran replaces the drawn one.
 */
export function ornamentCss(slots: string[]): string {
  const vars = (sel: string, v: Record<string, string>) => `${sel}{${Object.entries(v).map(([k, x]) => `--${k}:${x}`).join(';')}}`;
  const toran = slots.includes('deco.toran') ? "url('/assets/generated/deco/toran.webp')" : TORAN;
  return [
    vars(':root', {
      arch: ARCH_MASK,
      toran,
      rosette: ROSETTE,
      rangoli: svg(EMBLEM_VIEW, mandala('#B89B5E')),
      garland: GARLAND,
      buti: BUTI,
      splash: SPLASH,
      lattice: LATTICE,
      pinked: PINKED,
      prule: PRULE,
      gota: GOTA,
      jasmine: JASMINE,
      carved: CARVED,
    }),
    ...(Object.keys(MOTIF) as PaletteKey[]).map((k) =>
      vars(`[data-palette="${k}"]`, {
        'ev-motif': MOTIF[k].img,
        'ev-motif-size': MOTIF[k].size,
        'ev-band': BAND[k].img,
        'ev-band-h': `${BAND[k].h}px`,
        'ev-emblem': svg(EMBLEM_VIEW, EMBLEM[k](MOTIF_INK[k])),
      }),
    ),
  ].join('\n');
}
