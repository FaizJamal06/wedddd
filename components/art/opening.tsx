/**
 * Drawn placeholders for scenes 0–3 (DESIGN.md §6). Every piece sits inside a <Slot> in Opening.tsx, so real art
 * dropped into /public/assets replaces it with no code change. Geometry is computed deterministically at module
 * load, so server and client render identical markup.
 */
import { useId, type CSSProperties } from 'react';

const f = (n: number) => n.toFixed(2);
export const svgUrl = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
const pt = (x: number, y: number) => `${f(x)} ${f(y)}`;

/** Ogee arch segments from (l, s) up to the pointed apex (centre, t) and down to (r, s). Follows a moveTo at (l, s). */
export function ogee(l: number, r: number, t: number, s: number) {
  const w = r - l;
  const h = s - t;
  const cx = (l + r) / 2;
  return (
    `C${pt(l, s - h * 0.55)} ${pt(l + w * 0.18, t + h * 0.4)} ${pt(l + w * 0.34, t + h * 0.3)}` +
    `C${pt(l + w * 0.43, t + h * 0.24)} ${pt(cx - w * 0.03, t + h * 0.12)} ${pt(cx, t)}` +
    `C${pt(cx + w * 0.03, t + h * 0.12)} ${pt(r - w * 0.43, t + h * 0.24)} ${pt(r - w * 0.34, t + h * 0.3)}` +
    `C${pt(r - w * 0.18, t + h * 0.4)} ${pt(r, s - h * 0.55)} ${pt(r, s)}`
  );
}


/* ---------- Monogram (preloader) ---------- */

/** A scalloped ring, one continuous path so it can be stroke-drawn. */
export function scallop(cx: number, cy: number, r: number, n: number, bump: number) {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const [x, y] = [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    if (!i) d += `M${f(x)} ${f(y)}`;
    else {
      const m = ((i - 0.5) / n) * Math.PI * 2 - Math.PI / 2;
      d += `Q${f(cx + (r + bump) * Math.cos(m))} ${f(cy + (r + bump) * Math.sin(m))} ${f(x)} ${f(y)}`;
    }
  }
  return d + 'Z';
}
const RING = scallop(60, 60, 44, 28, 4.5);
/** Mango leaves (toran) at eight points of the ring. */
const LEAVES = Array.from({ length: 8 }, (_, i) => (i * 45).toString());

export function Monogram({ initials }: { initials: [string, string] }) {
  return (
    <div className="mono">
      <svg className="mono-ring" viewBox="0 0 120 120" aria-hidden>
        <path d={RING} pathLength={1} />
        <circle cx="60" cy="60" r="38" pathLength={1} />
        {LEAVES.map((deg) => (
          <path key={deg} d="M60 8c3.2 3.4 3.2 8.4 0 11.6c-3.2-3.2-3.2-8.2 0-11.6z" pathLength={1} transform={`rotate(${deg} 60 60)`} />
        ))}
      </svg>
      <p className="mono-initials">
        {initials[0]}
        <span aria-hidden>·</span>
        {initials[1]}
      </p>
    </div>
  );
}

/* ---------- Gate ---------- */

export const LATTICE = svgUrl(
  `<svg xmlns='http://www.w3.org/2000/svg' width='30' height='30'><path d='M15 1L29 15L15 29L1 15Z' fill='none' stroke='#8a6a2e' stroke-width='1.5'/><rect x='8' y='8' width='14' height='14' fill='none' stroke='#6e5524' stroke-width='1.1'/><circle cx='15' cy='15' r='2.1' fill='#b89b5e'/></svg>`,
);
const LOTUS = svgUrl(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 70'><g fill='none' stroke='#b89b5e' stroke-width='1.6' stroke-linejoin='round'><path d='M50 8c10 12 10 34 0 50c-10-16-10-38 0-50z'/><path d='M50 58c-4-18-16-30-32-34c2 18 14 30 32 34z'/><path d='M50 58c4-18 16-30 32-34c-2 18-14 30-32 34z'/><path d='M50 58c-12-8-28-10-42-4c12 8 28 9 42 4z'/><path d='M50 58c12-8 28-10 42-4c-12 8-28 9-42 4z'/><path d='M22 64h56'/></g></svg>`,
);
export const gateVars = { '--lattice': LATTICE, '--lotus': LOTUS } as CSSProperties;

export function DoorArt() {
  return (
    <>
      <div className="door-studs" />
      <div className="door-frame" />
      <div className="door-jaali" />
      <div className="door-panel" />
    </>
  );
}

/**
 * The gate scene, in a fixed 400×860 box that opening.css sizes to the screen height. The doors are HTML
 * (they swing in 3D) placed in the same box by percentage: doorway x 60–340, y 130–820 → left 15%, width 70%,
 * top 15.12%, bottom 4.65%. This SVG sits in front of the doors; the doorway is cut out by a mask, so the arch
 * hides the doors' square tops the way a real gateway does.
 * The sky colours are mirrored in opening.css (.gate background) for screens wider than the box.
 */
const HOLE = 'M60 820V300A168 168 0 0 1 200 134.35A168 168 0 0 1 340 300V820Z';
const STARS: [number, number, number][] = [
  [34, 40, 1], [88, 18, 0.7], [142, 62, 0.9], [176, 24, 0.6], [228, 52, 1.1], [262, 16, 0.7], [318, 38, 0.8], [372, 70, 1],
  [12, 120, 0.7], [118, 108, 0.6], [250, 96, 0.8], [392, 150, 0.6], [56, 210, 0.6], [350, 236, 0.7], [20, 300, 0.5], [384, 330, 0.5],
];
const PETALS: [number, number, string][] = [
  [120, 829, '#e8961e'], [146, 832, '#d98a84'], [174, 827, '#f2b33d'], [214, 831, '#e8961e'], [238, 828, '#d98a84'], [270, 832, '#f2b33d'], [292, 828, '#e8961e'],
];

export function GateScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 860" aria-hidden>
      <defs>
        <linearGradient id="gs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#121631" />
          <stop offset=".28" stopColor="#1f2647" />
          <stop offset=".48" stopColor="#57423f" />
          <stop offset=".6" stopColor="#a0623e" />
          <stop offset=".651" stopColor="#e2a15a" />
        </linearGradient>
        <linearGradient id="gs-stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2e2321" />
          <stop offset=".45" stopColor="#4a3529" />
          <stop offset="1" stopColor="#74503a" />
        </linearGradient>
        <linearGradient id="gs-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a3530" />
          <stop offset="1" stopColor="#6e4c38" />
        </linearGradient>
        <radialGradient id="gs-diya" r=".5">
          <stop offset="0" stopColor="#ffc878" stopOpacity=".8" />
          <stop offset=".4" stopColor="#ffaa5a" stopOpacity=".3" />
          <stop offset="1" stopColor="#ff9650" stopOpacity="0" />
        </radialGradient>
        <mask id="gs-hole" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="860">
          <rect width="400" height="860" fill="#fff" />
          <path d={HOLE} fill="#000" />
        </mask>
      </defs>

      <g mask="url(#gs-hole)">
        <rect width="400" height="860" fill="url(#gs-sky)" />
        {STARS.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="#fff6e0" opacity={0.35 + (i % 4) * 0.15} />
        ))}
        {/* garden wall either side of the gateway */}
        <rect y="552" width="400" height="10" fill="#5a4232" />
        <rect y="562" width="400" height="258" fill="url(#gs-wall)" />
        <path d={Array.from({ length: 11 }, (_, i) => `M0 ${584 + i * 22}H400`).join('')} stroke="#000" strokeOpacity=".14" />
        {/* gateway: piers, arch frame, cornice */}
        <rect x="22" y="96" width="356" height="724" fill="url(#gs-stone)" />
        <path d="M52 760V300A176 176 0 0 1 200 126.24A176 176 0 0 1 348 300V760" fill="none" stroke="#c9a46a" strokeOpacity=".5" strokeWidth="1.5" />
        <path d={HOLE} fill="none" stroke="#24191a" strokeWidth="9" />
        <rect x="22" y="96" width="356" height="16" fill="#2a201d" />
        <path d={Array.from({ length: 30 }, (_, i) => `M${28 + i * 12} 112v5h6v-5`).join('')} fill="#2a201d" />
        {[96, 304].map((x) => (
          <g key={x} fill="none" stroke="#c9a46a" strokeOpacity=".45" strokeWidth="1.2">
            <circle cx={x} cy="168" r="12" />
            {Array.from({ length: 8 }, (_, i) => (
              <ellipse key={i} cx={x} cy="161" rx="2.4" ry="5" transform={`rotate(${i * 45} ${x} 168)`} />
            ))}
          </g>
        ))}
        {[22, 340].map((x) => (
          <g key={x}>
            <rect x={x} y="292" width="38" height="14" fill="#2a201d" />
            <rect x={x + 8} y="330" width="22" height="410" fill="none" stroke="#c9a46a" strokeOpacity=".22" />
            <rect x={x} y="760" width="38" height="60" fill="#5e4232" />
          </g>
        ))}
        {/* parapet and chhatris against the sky */}
        <rect x="16" y="84" width="368" height="12" fill="#2a201d" />
        {[41, 359].map((x) => (
          <g key={x} fill="#241b19">
            <rect x={x - 16} y="60" width="32" height="5" />
            <rect x={x - 13} y="65" width="3" height="19" />
            <rect x={x + 10} y="65" width="3" height="19" />
            <path d={`M${x - 17} 61Q${x} 22 ${x + 17} 61Z`} />
            <path d={`M${x} 34V20`} stroke="#241b19" strokeWidth="2" />
          </g>
        ))}
        <path d="M192 84Q200 62 208 84Z" fill="#241b19" />
        <path d="M200 66V54" stroke="#241b19" strokeWidth="2" />
        {/* threshold steps with scattered petals */}
        <rect y="820" width="400" height="18" fill="#6a4836" />
        <rect y="820" width="400" height="1.5" fill="#8a6448" />
        <rect y="838" width="400" height="22" fill="#4e3528" />
        {PETALS.map(([x, y, c], i) => (
          <ellipse key={i} cx={x} cy={y} rx="2.6" ry="1.5" fill={c} transform={`rotate(${i * 37} ${x} ${y})`} />
        ))}
      </g>

      {/* diyas on the step; their glow is light, so it may fall across the doors */}
      <g className="gs-glow">
        {[82, 318].map((x) => (
          <circle key={x} cx={x} cy="806" r="92" fill="url(#gs-diya)" />
        ))}
      </g>
      {[82, 318].map((x) => (
        <g key={x}>
          <path d={`M${x - 9} 822Q${x} 832 ${x + 9} 822Z`} fill="#8e4f26" />
          <path d={`M${x} 821C${x - 3} 815 ${x - 1.4} 810 ${x} 806C${x + 1.4} 810 ${x + 3} 815 ${x} 821Z`} fill="#ffd27a" />
        </g>
      ))}
    </svg>
  );
}

/** Wobbly wax outline through 16 radii, smoothed with quadratic midpoints. */
const WAX = (() => {
  const r = [46, 47.5, 45.8, 47, 46.2, 48, 45.5, 46.8, 47.4, 45.9, 46.6, 48.2, 45.7, 47, 46.3, 47.6];
  const p = r.map((v, i) => {
    const a = (i / r.length) * Math.PI * 2;
    return [50 + v * Math.cos(a), 50 + v * Math.sin(a)];
  });
  const mid = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = mid(p[0], p[1]);
  let d = `M${f(start[0])} ${f(start[1])}`;
  for (let i = 1; i <= p.length; i++) {
    const c = p[i % p.length];
    const m = mid(c, p[(i + 1) % p.length]);
    d += `Q${f(c[0])} ${f(c[1])} ${f(m[0])} ${f(m[1])}`;
  }
  return d + 'Z';
})();

/** The wax body only. It sits in the gate.seal slot; the generated image is likewise blank in the centre. */
export function SealWax() {
  const id = useId();
  return (
    <svg viewBox="0 0 100 100" aria-hidden>
      <defs>
        <radialGradient id={`${id}w`} cx="38%" cy="32%" r="72%">
          <stop offset="0" stopColor="#d4533c" />
          <stop offset=".55" stopColor="#a32e22" />
          <stop offset="1" stopColor="#6b1b14" />
        </radialGradient>
      </defs>
      <path d={WAX} fill={`url(#${id}w)`} />
      <circle cx="50" cy="50" r="33" fill="none" stroke="#6b1b14" strokeWidth="3.2" opacity=".55" />
      <circle cx="49.4" cy="49.4" r="33" fill="none" stroke="#ee8b70" strokeWidth="1" opacity=".5" />
    </svg>
  );
}

/** The embossed initials, always drawn in code over the wax (drawn or generated), so they follow content. */
export function SealMono({ initials }: { initials: [string, string] }) {
  const text = `${initials[0]}${initials[1]}`;
  return (
    <svg viewBox="0 0 100 100" aria-hidden>
      <text x="49.4" y="57.4" textAnchor="middle" className="seal-mono" fill="#ee8b70" opacity=".45">
        {text}
      </text>
      <text x="50" y="58" textAnchor="middle" className="seal-mono" fill="#661912">
        {text}
      </text>
    </svg>
  );
}

/** Red-and-gold mauli thread wrapped between the two door rings, tails hanging from the seal. */
export function Thread({ className }: { className?: string }) {
  const d = 'M22 40C60 18 140 62 178 40M22 40C60 62 140 18 178 40M100 40C95 52 99 62 92 76M100 40C105 54 102 64 109 78';
  return (
    <svg className={className} viewBox="0 0 200 80" aria-hidden>
      <path d={d} fill="none" stroke="#9e2219" strokeWidth="3.4" strokeLinecap="round" />
      <path d={d} fill="none" stroke="#e2c27a" strokeWidth="1.4" strokeDasharray="2 4.5" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- Strand curtain ---------- */

export const marigold = (cx: number, cy: number, r: number) => {
  const ring = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2;
    return `<circle cx='${f(cx + r * 0.72 * Math.cos(a))}' cy='${f(cy + r * 0.72 * Math.sin(a))}' r='${f(r * 0.36)}' fill='#f0a03a'/>`;
  }).join('');
  return `<circle cx='${cx}' cy='${cy}' r='${r}' fill='#d47f17'/>${ring}<circle cx='${cx}' cy='${cy}' r='${f(r * 0.52)}' fill='#f6b847'/><circle cx='${cx}' cy='${cy}' r='${f(r * 0.22)}' fill='#b8661a'/>`;
};
/** One repeat of a ladi: a marigold over a jasmine bud, on a cord. */
const STRAND_TILE = svgUrl(
  `<svg xmlns='http://www.w3.org/2000/svg' width='24' height='30'><path d='M12 0V30' stroke='#7a5a24' stroke-width='.8'/>${marigold(12, 9, 7.6)}<path d='M12 19.4c2.5 1.7 2.7 5.8 0 8.3c-2.7-2.5-2.5-6.6 0-8.3z' fill='#fbf5e6' stroke='#dcd0b4' stroke-width='.6'/></svg>`,
);
const TASSEL = svgUrl(`<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24'>${marigold(12, 12, 10.5)}</svg>`);
export const TORAN = svgUrl(
  `<svg xmlns='http://www.w3.org/2000/svg' width='28' height='40'><rect width='28' height='5' fill='#7a5a24'/><path d='M14 5c5.5 7 5.5 20 0 30c-5.5-10-5.5-23 0-30z' fill='#6f7f5c'/><path d='M14 7V33' stroke='#4f5b43' stroke-width='.7'/>${marigold(0, 5, 6)}${marigold(28, 5, 6)}</svg>`,
);
export const strandVars = { '--strand': STRAND_TILE, '--tassel': TASSEL, '--toran': TORAN } as CSSProperties;

export const STRAND_COUNT = 18;
/** Deterministic lengths (% of stage height) so server and client agree. */
export const strandLen = (i: number) => 52 + ((i * 37) % 26);

/* ---------- Stage layers ---------- */

/** Morning light rays fanning down from the sun. Coloured by --glow, so they follow the light arc. */
export function Rays({ className }: { className?: string }) {
  const id = useId();
  const angles = [-40, -28, -17, -7, 3, 13, 24, 36];
  return (
    <svg className={className} viewBox="0 0 400 600" preserveAspectRatio="xMidYMin slice" aria-hidden>
      <defs>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--glow)', stopOpacity: 0.55 }} />
          <stop offset="1" style={{ stopColor: 'var(--glow)', stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      <g fill={`url(#${id}r)`}>
        {angles.map((a, i) => (
          <path key={a} d={`M198 140L${168 - (i % 3) * 8} 600H${232 + (i % 3) * 8}L202 140Z`} transform={`rotate(${a} 200 140)`} opacity={0.5 + (i % 2) * 0.3} />
        ))}
      </g>
    </svg>
  );
}

export function Arches() {
  const xs = [120, 360, 600, 840, 1080];
  return (
    <svg viewBox="0 0 1200 500" preserveAspectRatio="xMidYMax meet" aria-hidden>
      <rect y="128" width="1200" height="372" fill="#ecd9b6" />
      <rect y="112" width="1200" height="20" fill="#dcc39a" />
      {[
        [220, 1],
        [600, 1.25],
        [980, 1],
      ].map(([x, k]) => (
        <g key={x} fill="#e3cca3" transform={`translate(${x} 112) scale(${k}) translate(${-x} -112)`}>
          {[-34, -12, 12, 34].map((dx) => (
            <rect key={dx} x={x + dx - 3} y="70" width="6" height="42" fill="#dcc39a" />
          ))}
          <rect x={x - 44} y="62" width="88" height="9" fill="#d2b78b" />
          <path d={`M${x - 38} 63Q${x} -6 ${x + 38} 63Z`} />
          <path d={`M${x} 18V2`} stroke="#b89b5e" strokeWidth="3" />
          <circle cx={x} cy="0" r="4" fill="#c9ad72" />
        </g>
      ))}
      {xs.map((x) => (
        <g key={x}>
          <path d={`M${x - 86} 500V300C${x - 86} 232 ${x - 32} 190 ${x} 168C${x + 32} 190 ${x + 86} 232 ${x + 86} 300V500Z`} fill="#d8bb8d" />
          <path d={`M${x - 70} 500V306C${x - 70} 246 ${x - 26} 210 ${x} 192C${x + 26} 210 ${x + 70} 246 ${x + 70} 306V500Z`} fill="#f1e2c4" opacity=".55" />
        </g>
      ))}
    </svg>
  );
}

export function Mandap() {
  const pillars = [130, 230, 370, 470];
  const garlands = [
    [130, 230],
    [230, 370],
    [370, 470],
  ];
  return (
    <svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMax meet" aria-hidden>
      <rect x="60" y="384" width="480" height="36" fill="#e6d0a8" />
      <rect x="92" y="362" width="416" height="24" fill="#f0dfbf" />
      <path d="M108 178Q300 44 492 178Z" fill="#f3e4c6" />
      <rect x="98" y="170" width="404" height="14" fill="#b89b5e" />
      <path d="M300 74V44" stroke="#b89b5e" strokeWidth="4" />
      <circle cx="300" cy="40" r="6" fill="#b89b5e" />
      {pillars.map((x) => (
        <g key={x}>
          <rect x={x - 8} y="184" width="16" height="178" fill="#f6ebd3" />
          <rect x={x - 12} y="184" width="24" height="10" fill="#c9ad72" />
          <rect x={x - 12} y="352" width="24" height="10" fill="#c9ad72" />
        </g>
      ))}
      {garlands.map(([a, b]) => (
        <path key={a} d={`M${a} 198Q${(a + b) / 2} 246 ${b} 198`} fill="none" stroke="#e8961e" strokeWidth="8" strokeDasharray="0.1 9" strokeLinecap="round" />
      ))}
      {[110, 490].map((x) => (
        <path key={x} d={`M${x} 184V300`} stroke="#e8961e" strokeWidth="7" strokeDasharray="0.1 9" strokeLinecap="round" />
      ))}
    </svg>
  );
}

/** A corner of flower beds: leaves, marigolds and roses. Mirrored in CSS for the right corner. */
export function Blooms({ className }: { className?: string }) {
  const leaves: [number, number, number][] = [
    [40, 200, -30], [90, 170, -60], [150, 210, 20], [210, 190, 50], [20, 140, -80], [120, 120, -20], [250, 230, 70],
  ];
  const marigolds: [number, number, number][] = [
    [60, 220, 26], [140, 160, 20], [200, 236, 22], [30, 168, 16],
  ];
  const roses: [number, number, number][] = [
    [100, 206, 24], [176, 196, 18], [70, 140, 14],
  ];
  return (
    <svg className={className} viewBox="0 0 300 260" preserveAspectRatio="xMinYMax meet" aria-hidden>
      {leaves.map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="34" ry="12" fill={i % 2 ? '#6f7f5c' : '#55633f'} transform={`rotate(${r} ${x} ${y})`} />
      ))}
      {roses.map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill="#d9a5a0" />
          <circle cx={x} cy={y} r={r * 0.62} fill="#c98a85" />
          <path d={`M${x} ${y}m-${r * 0.3} 0a${r * 0.3} ${r * 0.3} 0 1 1 ${r * 0.45} ${r * 0.2}`} fill="none" stroke="#a9645f" strokeWidth="2" />
        </g>
      ))}
      {marigolds.map(([x, y, r], i) => (
        <g key={i} dangerouslySetInnerHTML={{ __html: marigold(x, y, r) }} />
      ))}
    </svg>
  );
}

export function Divider({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 16" aria-hidden>
      <path d="M4 8H68M92 8H156" stroke="currentColor" strokeWidth="1" />
      <g dangerouslySetInnerHTML={{ __html: marigold(80, 8, 6.5) }} />
    </svg>
  );
}

/* ---------- Diya ---------- */

/** A clay diya with its flame and glow. The flame flickers in CSS (.diya-flame), only on screen and never under
 *  reduced motion. 40×48. */
export function Diya({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg className={`diya ${className ?? ''}`} viewBox="0 0 40 48" overflow="visible" aria-hidden>
      <defs>
        <radialGradient id={`${id}g`} r=".5">
          <stop offset="0" stopColor="#ffd88a" stopOpacity=".75" />
          <stop offset=".45" stopColor="#ffb55a" stopOpacity=".28" />
          <stop offset="1" stopColor="#ff9650" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}f`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ff8a2a" />
          <stop offset=".45" stopColor="#ffd27a" />
          <stop offset="1" stopColor="#fff6dc" />
        </linearGradient>
      </defs>
      <circle className="diya-glow" cx="20" cy="22" r="22" fill={`url(#${id}g)`} />
      <path className="diya-flame" d="M20 31C15.6 25 17.4 16 20 8C22.6 16 24.4 25 20 31Z" fill={`url(#${id}f)`} />
      <path d="M20 30.5c-1.4-2-1-4.4 0-6.6c1 2.2 1.4 4.6 0 6.6z" fill="#fff8e6" />
      <path d="M3 32Q20 29 37 32Q34 45 20 45Q6 45 3 32Z" fill="#9a4f26" />
      <path d="M3 32Q20 35.5 37 32" fill="none" stroke="#e7a568" strokeWidth="1.2" />
      <path d="M8 37.5q12 4 24 0" fill="none" stroke="#f0c48a" strokeWidth="1.1" strokeDasharray=".1 3.2" strokeLinecap="round" />
    </svg>
  );
}
