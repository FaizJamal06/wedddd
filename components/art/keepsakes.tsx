/**
 * Keepsakes for scenes 6–13 (DESIGN.md §6b): the marigold swag over Save the Date, diyas, the brass kalash, the
 * shagun envelope (Blessings opens it, RSVP seals it), and the jaali corners of the RSVP card.
 * Drawn in code and deterministic, so server and client agree. Decorative throughout (aria-hidden).
 */
import { useId, type ReactNode } from 'react';
import { marigold, SealMono, SealWax } from './opening';

const f = (n: number) => n.toFixed(2);
const q = (a: number, b: number, c: number, t: number) => (1 - t) ** 2 * a + 2 * (1 - t) * t * b + t * t * c;

/* ---------- Marigold swag ---------- */

const HANG = [8, 180, 352];
/** A garland draped in two scallops between three hang points, mango leaves at each, tassels at the ends. 360×84. */
const SWAG = (() => {
  let beads = '';
  for (let k = 0; k < 2; k++) {
    const [x0, x1] = [HANG[k], HANG[k + 1]];
    const n = 14;
    for (let i = 1; i < n; i++) {
      const t = i / n;
      const [x, y] = [q(x0, (x0 + x1) / 2, x1, t), q(8, 62, 8, t)];
      beads += i % 5 === 0 ? `<circle cx='${f(x)}' cy='${f(y)}' r='4.6' fill='#b3262b'/><circle cx='${f(x - 1.2)}' cy='${f(y - 1.2)}' r='1.6' fill='#d6545a'/>` : marigold(+f(x), +f(y), i % 2 ? 7.2 : 6.3);
    }
  }
  const leaf = (x: number, a: number) => `<path d='M0 0c3.4 6 3.4 17 0 24c-3.4-7-3.4-18 0-24z' fill='${a % 2 ? '#6f7f5c' : '#55633f'}' transform='translate(${x} 6) rotate(${a})'/>`;
  const tassel = (x: number) =>
    `<path d='M${x} 8V60' stroke='#7a5a24' stroke-width='.9'/>${marigold(x, 30, 6)}${marigold(x, 44, 5.2)}` +
    `<path d='M${x} 51c2.4 1.6 2.6 5.6 0 8c-2.6-2.4-2.4-6.4 0-8z' fill='#fbf5e6' stroke='#cfc2a3' stroke-width='.6'/>`;
  return HANG.map((x, i) => leaf(x, -38) + leaf(x, 38) + leaf(x, 0) + (i === 1 ? '' : tassel(x))).join('') + beads + HANG.map((x) => marigold(x, 9, 8)).join('');
})();

export function Swag({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 360 84" aria-hidden dangerouslySetInnerHTML={{ __html: SWAG }} />;
}

/* The diya lives in ./opening (the names scene uses it in the first-load chunk); re-exported here. */
export { Diya } from './opening';

/* ---------- Brass kalash ---------- */

const POT = 'M47 60C47 65 43 67 41 70C23 78 17 96 23 112C28 126 41 132 60 132C79 132 92 126 97 112C103 96 97 78 79 70C77 67 73 65 73 60Z';
const MANGO = 'M0 0c8-6.4 23-6.4 32 0c-9 6.4-24 6.4-32 0z';

/** A brass kalash on a plate: mango leaves, a coconut, a mauli thread at the neck, kumkum dots. 120×150. */
export function Kalash({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg className={className} viewBox="0 0 120 150" aria-hidden>
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7a5a24" />
          <stop offset=".28" stopColor="#f0d58e" />
          <stop offset=".5" stopColor="#b8913f" />
          <stop offset=".7" stopColor="#dcbc6c" />
          <stop offset="1" stopColor="#6e4f1c" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="139" rx="40" ry="7" fill={`url(#${id}b)`} stroke="#6e5524" strokeWidth=".6" />
      {[[34, 140], [44, 143], [76, 142], [86, 139], [52, 144], [68, 144]].map(([x, y]) => (
        <ellipse key={x} cx={x} cy={y} rx="1.6" ry=".8" fill="#fbf5e6" />
      ))}
      {[-158, -128, -52, -22].map((a, i) => (
        <path key={a} d={MANGO} fill={i % 2 ? '#6f7f5c' : '#55633f'} transform={`translate(60 56) rotate(${a})`} />
      ))}
      <ellipse cx="60" cy="38" rx="14" ry="17" fill="#8a5a2b" />
      <path d="M50 30q10-6 20 0M49 38q11-5 22 0M51 46q9-4 18 0" fill="none" stroke="#5e3a18" strokeWidth=".9" />
      <path d="M60 21c-2-5 1-8 3-9c0 3-1 6-3 9z" fill="#6f7f5c" />
      <ellipse cx="60" cy="59" rx="21" ry="4.4" fill={`url(#${id}b)`} stroke="#6e5524" strokeWidth=".6" />
      <path d={POT} fill={`url(#${id}b)`} stroke="#6e5524" strokeWidth=".7" />
      <path d="M41 71Q60 78 79 71" fill="none" stroke="#a3232a" strokeWidth="2.6" />
      <path d="M41 71Q60 78 79 71" fill="none" stroke="#f0d58e" strokeWidth="1" strokeDasharray="2 3" />
      <path d="M25 100Q60 114 95 100" fill="none" stroke="#6e5524" strokeWidth=".8" />
      <path d="M26 106Q60 120 94 106" fill="none" stroke="#6e5524" strokeWidth="1" strokeDasharray=".1 4" strokeLinecap="round" />
      <path d="M38 88q4-6 8 0q-4 6-8 0zM74 88q4-6 8 0q-4 6-8 0z" fill="#6e5524" opacity=".5" />
      {[[60, 86, 2.8], [54, 94, 1.8], [66, 94, 1.8]].map(([x, y, r]) => (
        <circle key={x + y} cx={x} cy={y} r={r} fill="#b3262b" />
      ))}
      <path d="M36 82c-2 10-2 22 2 32" fill="none" stroke="#fff6d8" strokeOpacity=".5" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- Shagun envelope ---------- */

/** A gota-patti trim: a dark edge, gold ribbon, and pale capsule "leaves" along it. */
function Gota({ d }: { d: string }) {
  return (
    <g fill="none" strokeLinejoin="round">
      <path d={d} stroke="#5e3f10" strokeWidth="10" />
      <path d={d} stroke="#d9b45c" strokeWidth="8" />
      <path d={d} stroke="#fbeab2" strokeWidth="3.4" strokeDasharray="3.6 6.4" strokeLinecap="round" />
    </g>
  );
}

/**
 * The red-and-gold shagun envelope with gota-patti trim and a wax seal. `children` is the card that lives in it
 * (cards.css stacks it between the back and the pocket front). `open` renders the flap up and the seal gone, which
 * is the static (reduced-motion) state; GSAP animates from explicit values either way.
 */
export function Envelope({ initials, open, className, children }: { initials: [string, string]; open?: boolean; className?: string; children?: ReactNode }) {
  const id = useId();
  return (
    <div className={`env ${className ?? ''}`} data-open={open ? '' : undefined}>
      {children}
      <div className="env-body">
        <div className="env-back" />
        <svg className="env-pocket" viewBox="0 0 320 200" aria-hidden>
          <defs>
            <linearGradient id={`${id}p`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#a02424" />
              <stop offset="1" stopColor="#6e1414" />
            </linearGradient>
          </defs>
          <path d="M0 0L160 116L320 0V200H0Z" fill={`url(#${id}p)`} />
          <path d="M0 200L140 102M320 200L180 102" stroke="#3e0808" strokeOpacity=".4" strokeWidth="1.2" />
          <Gota d="M6 4V194H314V4" />
          <Gota d="M6 4L160 115L314 4" />
        </svg>
        <div className="env-flap" aria-hidden>
          <svg className="env-flap-f" viewBox="0 0 320 124">
            <defs>
              <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#8a1c1c" />
                <stop offset="1" stopColor="#b02c2c" />
              </linearGradient>
            </defs>
            <path d="M0 0H320L172 114Q160 123 148 114Z" fill={`url(#${id}f)`} />
            <Gota d="M5 3L155 110Q160 114 165 110L315 3" />
          </svg>
          <div className="env-flap-b" />
        </div>
        <div className="env-seal" aria-hidden>
          <SealWax />
          <SealMono initials={initials} />
        </div>
      </div>
    </div>
  );
}

/* ---------- Jaali corner ---------- */

/** A carved jaali in a cusped corner, drawn for top-left; CSS mirrors it. 80×80. */
export function JaaliCorner({ className }: { className?: string }) {
  const id = useId();
  const edge = 'M0 0H76C70 9 61 8 55 15C48 22 51 32 42 38C36 47 26 45 18 53C10 59 11 69 0 76Z';
  return (
    <svg className={className} viewBox="0 0 80 80" aria-hidden>
      <defs>
        <pattern id={`${id}j`} width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M6 .8L7.6 4.4L11.2 6L7.6 7.6L6 11.2L4.4 7.6L.8 6L4.4 4.4Z" fill="none" stroke="#a8843f" strokeWidth=".8" />
          <circle cx="0" cy="0" r="1.3" fill="#a8843f" />
          <circle cx="12" cy="12" r="1.3" fill="#a8843f" />
        </pattern>
        <clipPath id={`${id}c`}>
          <path d={edge} />
        </clipPath>
      </defs>
      <rect width="80" height="80" fill={`url(#${id}j)`} clipPath={`url(#${id}c)`} />
      <path d={edge} fill="none" stroke="#a8843f" strokeWidth="1.3" />
      <path d="M86 0C78 14 66 12 60 20C53 28 56 40 46 46C39 56 26 54 20 60C12 66 14 78 0 86" fill="none" stroke="#a8843f" strokeWidth=".7" strokeDasharray=".1 3" strokeLinecap="round" />
    </svg>
  );
}
