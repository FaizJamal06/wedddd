/**
 * The names scene's frame (scene 3, DESIGN.md §6): a carved sandstone jharokha window in the gate's stone, lit by
 * dawn; the paisley flourish around the "&", the filigree divider, and the doves. Drawn in code, deterministic.
 * The window is three pieces so it fits any name length: a fixed-aspect top (dome, chhajja, cusped arch), CSS
 * pilasters that stretch, a fixed-aspect sill with corbels.
 */
import { useId, type CSSProperties } from 'react';
import { ogee, svgUrl } from './opening';

const f = (n: number) => n.toFixed(2);

/** Dawn-lit sandstone: the gate's stone in morning light. */
const STONE = { hi: '#ecd5a9', top: '#d9b688', low: '#b48c5e', deep: '#8e6a42', line: '#7a5838' } as const;

/** A gold-line carved rosette, like the gate's spandrels. */
const rosette = (x: number, y: number, r: number) =>
  `<g fill='none' stroke='${STONE.hi}' stroke-width='.45'><circle cx='${x}' cy='${y}' r='${r}'/>${Array.from({ length: 8 }, (_, i) => `<ellipse cx='${x}' cy='${f(y - r * 0.52)}' rx='${f(r * 0.2)}' ry='${f(r * 0.4)}' transform='rotate(${i * 45} ${x} ${y})'/>`).join('')}</g><circle cx='${x}' cy='${y}' r='${f(r * 0.18)}' fill='${STONE.hi}'/>`;

/** Top piece, viewBox 0 −6 100 50: a small chhatri dome, the chhajja eave with dentils, and the stone face with a
 *  cusped ogee opening (the opening holds a pale wash of dawn so the names read). */
export function JharokhaTop({ className }: { className?: string }) {
  const id = useId();
  const open = `M16 44${ogee(16, 84, 28, 44)}Z`;
  const dentils = Array.from({ length: 32 }, (_, i) => `M${f(2 + i * 3)} 23.6h1.6v1.6h-1.6z`).join('');
  return (
    <svg className={className} viewBox="0 -6 100 50" aria-hidden>
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={STONE.top} />
          <stop offset="1" stopColor={STONE.low} />
        </linearGradient>
        <linearGradient id={`${id}d`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={STONE.low} />
          <stop offset=".4" stopColor={STONE.hi} />
          <stop offset="1" stopColor={STONE.deep} />
        </linearGradient>
      </defs>
      <path d={open} fill="rgb(255 249 234 / .5)" />
      <path fillRule="evenodd" d={`M5 22H95V44H5Z${open}`} fill={`url(#${id}s)`} />
      <path d={`M14.4 44${ogee(14.4, 85.6, 26.2, 44)}`} fill="none" stroke={STONE.hi} strokeWidth=".55" />
      <path d={`M17.4 44${ogee(17.4, 82.6, 29.6, 44)}`} fill="none" stroke={STONE.line} strokeWidth=".8" strokeDasharray=".1 1.7" strokeLinecap="round" />
      <path d={`M16 44${ogee(16, 84, 28, 44)}`} fill="none" stroke={STONE.line} strokeWidth=".5" />
      <g dangerouslySetInnerHTML={{ __html: rosette(10.4, 31, 3.4) + rosette(89.6, 31, 3.4) }} />
      {/* chhajja: a sloped eave with dentils under it */}
      <path d="M0.5 22H99.5L93 14.6H7Z" fill={`url(#${id}d)`} stroke={STONE.line} strokeWidth=".35" />
      <path d="M0.5 22H99.5V23.6H0.5Z" fill={STONE.deep} />
      <path d={dentils} fill={STONE.line} opacity=".7" />
      {/* the dome and two corner finials */}
      <path d="M33 14.6H67V11.6H33Z" fill={STONE.low} stroke={STONE.line} strokeWidth=".35" />
      <path d="M36 11.6Q50 -7 64 11.6Z" fill={`url(#${id}d)`} stroke={STONE.line} strokeWidth=".35" />
      <path d="M43 11.4Q46 3 50 1.2M57 11.4Q54 3 50 1.2" fill="none" stroke={STONE.line} strokeWidth=".3" opacity=".7" />
      <path d="M50 1.4V-3.4" stroke={STONE.line} strokeWidth=".6" />
      <circle cx="50" cy="-4.4" r="1.1" fill="#b89b5e" />
      {[9, 91].map((x) => (
        <g key={x}>
          <path d={`M${x - 4} 14.6Q${x} 7 ${x + 4} 14.6Z`} fill={`url(#${id}d)`} stroke={STONE.line} strokeWidth=".3" />
          <path d={`M${x} 8.8V6.4`} stroke={STONE.line} strokeWidth=".45" />
        </g>
      ))}
    </svg>
  );
}

/** Sill, viewBox 0 0 100 16: the ledge, a carved band of quatrefoils, and five corbels. */
export function JharokhaSill({ className }: { className?: string }) {
  const id = useId();
  const corbels = [10, 30, 50, 70, 90].map((x) => `M${x - 4} 9H${x + 4}C${x + 4} 12 ${x + 1.4} 12.4 ${x + 1} 16H${x - 1}C${x - 1.4} 12.4 ${x - 4} 12 ${x - 4} 9Z`).join('');
  return (
    <svg className={className} viewBox="0 0 100 16" aria-hidden>
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={STONE.hi} />
          <stop offset="1" stopColor={STONE.low} />
        </linearGradient>
      </defs>
      <path d={corbels} fill={`url(#${id}s)`} stroke={STONE.line} strokeWidth=".35" />
      <path d="M1 4H99V9H1Z" fill={STONE.low} stroke={STONE.line} strokeWidth=".35" />
      <g fill="none" stroke={STONE.hi} strokeWidth=".4">
        {Array.from({ length: 12 }, (_, i) => 6 + i * 8).map((x) => (
          <path key={x} d={`M${x} 5.2a1.3 1.3 0 0 1 0 2.6a1.3 1.3 0 0 1 0-2.6zM${x - 1.3} 6.5h2.6M${x} 5.2v2.6`} />
        ))}
      </g>
      <path d="M0 0H100V4H0Z" fill={`url(#${id}s)`} stroke={STONE.line} strokeWidth=".35" />
    </svg>
  );
}

/** The carved pilaster tile (12×18, repeats down each side): a lozenge chain in relief. */
const PILASTER = svgUrl(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 18'><path d='M6 1.6L10 9L6 16.4L2 9Z' fill='none' stroke='${STONE.line}' stroke-width='.55' opacity='.75'/><path d='M6 2.4L9.4 9L6 15.6' fill='none' stroke='${STONE.hi}' stroke-width='.4'/><circle cx='6' cy='9' r='1.2' fill='${STONE.hi}'/><path d='M1 0V18M11 0V18' stroke='${STONE.line}' stroke-width='.4' opacity='.6'/></svg>`,
);
export const jharokhaVars = { '--jw-pil': PILASTER } as CSSProperties;

/** The paisley flourish that draws itself around the "&": a curl and a tendril each side, drawn for 120×40. */
export function AmpFlourish({ className }: { className?: string }) {
  const half = 'M47 24C41 31 29 32 24 25C19 18 25 10 32 12.6C37 14.6 36 21 31 20.4C28 20 28 17 30.4 16.6M24 25C17 28 10 27 3 21';
  return (
    <svg className={className} viewBox="0 0 120 40" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path className="fl-draw" d={half} pathLength={1} />
        <path className="fl-draw" d={half} pathLength={1} transform="matrix(-1 0 0 1 120 0)" />
      </g>
      <g className="fl-dots" fill="currentColor">
        <circle cx="3" cy="17" r="1.3" />
        <circle cx="117" cy="17" r="1.3" />
        <circle cx="60" cy="38" r="1.1" />
      </g>
    </svg>
  );
}

/** Filigree divider under the names: a lotus bud, scrolls either side, fine dotted rules. 200×24. */
export function Filigree({ className }: { className?: string }) {
  const half = 'M92 13C84 13 80 6 72 7C65 8 66 17 72 16C76 15.4 75.6 11 72.4 11.4M72 16C62 21 52 13 44 13H8';
  return (
    <svg className={className} viewBox="0 0 200 24" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        <path className="fl-draw" d={half} pathLength={1} />
        <path className="fl-draw" d={half} pathLength={1} transform="matrix(-1 0 0 1 200 0)" />
      </g>
      <g className="fl-dots" fill="currentColor">
        <path d="M100 4C104 8 104 15 100 20C96 15 96 8 100 4Z" />
        <path d="M100 20C95 18 92.6 14 93 10.4C96.6 12 98.8 15.6 100 20ZM100 20C105 18 107.4 14 107 10.4C103.4 12 101.2 15.6 100 20Z" opacity=".7" />
        <circle cx="5" cy="13" r="1.4" />
        <circle cx="195" cy="13" r="1.4" />
      </g>
    </svg>
  );
}

/** A rose-ringed parakeet in flight, 48×24: green, a long tapering tail, a red hooked beak. The wings flap in CSS
 *  (.dove-wing); class names stay "dove" for the pair. */
export function Dove({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 24" overflow="visible" aria-hidden>
      <path className="dove-wing dove-wing-b" d="M27 12C24 5 18 1.4 12 2C17 5 20 9 23 13Z" fill="#3f7a2c" />
      <path d="M0 18.6L14 13.4C18 11 26 10 33 11.4C36 10.2 39 10.4 40.6 12.2L39.4 14.4C37 17 31 17.8 25 17L17 16.8Z" fill="#62a83e" />
      <path d="M0 18.6L14 13.4L17 16.8Z" fill="#4b8a30" />
      <path d="M40.4 11.8C42.6 11.6 44 12.6 43.6 14.4C42.8 13.6 41.6 13.4 40.4 13.8Z" fill="#c8322a" />
      <path d="M33.4 15.2C35.6 16.2 38 15.8 39.6 14.4" fill="none" stroke="#1f2a17" strokeWidth=".5" />
      <circle cx="38.2" cy="12.2" r=".75" fill="#1f2a17" />
      <path className="dove-wing" d="M28 12C28 4.6 32 .4 38 -.6C35 4 33.4 8.6 32.4 13Z" fill="#74b84c" stroke="#4b8a30" strokeWidth=".4" />
    </svg>
  );
}
