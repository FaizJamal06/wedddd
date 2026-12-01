/**
 * The desktop margin garden (DESIGN.md §7): a climbing vine with leaves, tendrils and blooms, drawn
 * deterministically so server and client agree. 240×2000 units; Margins.tsx sizes it to 200vh and reveals it top
 * to bottom with scroll, so it grows as the guest moves through the day.
 */
const W = 240;
export const VINE_H = 2000;
const f = (n: number) => n.toFixed(1);
const xAt = (y: number) => 150 + 38 * Math.sin((y / 210) * Math.PI) + 10 * Math.sin((y / 77) * Math.PI);

const STEM = (() => {
  let d = `M${f(xAt(-20))} -20`;
  for (let y = -4; y <= VINE_H + 20; y += 16) d += `L${f(xAt(y))} ${y}`;
  return d;
})();

const LEAVES = Array.from({ length: 30 }, (_, i) => {
  const y = 36 + i * 64;
  const out = i % 2 === 0;
  return { x: xAt(y), y, a: out ? -38 - (i % 3) * 8 : 200 + (i % 3) * 8, s: 0.9 + (i % 4) * 0.12, c: i % 3 ? '#6f7f5c' : '#55633f' };
});

const TENDRILS = [210, 690, 1170, 1650].map((y, i) => ({ x: xAt(y), y, flip: i % 2 }));

type Kind = 'marigold' | 'rose' | 'jasmine';
export const BLOOMS = Array.from({ length: 13 }, (_, i) => {
  const y = 120 + i * 145;
  const side = i % 2 ? 1 : -1;
  return { x: xAt(y) + side * 24, y, kind: (['marigold', 'rose', 'jasmine'] as Kind[])[i % 3], r: 11 + (i % 3) * 2, at: y / VINE_H };
});

function Bloom({ kind, r }: { kind: Kind; r: number }) {
  if (kind === 'rose')
    return (
      <>
        <circle r={r} fill="#d9a5a0" />
        <circle r={r * 0.62} fill="#c98a85" />
        <path d={`M${-r * 0.3} 0a${r * 0.3} ${r * 0.3} 0 1 1 ${r * 0.45} ${r * 0.2}`} fill="none" stroke="#a9645f" strokeWidth="1.6" />
      </>
    );
  if (kind === 'jasmine')
    return (
      <>
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx="0" cy={-r * 0.5} rx={r * 0.28} ry={r * 0.55} fill="#fbf5e6" stroke="#dcd0b4" strokeWidth=".6" transform={`rotate(${a})`} />
        ))}
        <circle r={r * 0.18} fill="#e8c07a" />
      </>
    );
  return (
    <>
      <circle r={r} fill="#d47f17" />
      {Array.from({ length: 10 }, (_, k) => (
        <circle key={k} cx={r * 0.72 * Math.cos((k / 10) * 6.283)} cy={r * 0.72 * Math.sin((k / 10) * 6.283)} r={r * 0.36} fill="#f0a03a" />
      ))}
      <circle r={r * 0.5} fill="#f6b847" />
    </>
  );
}

export function Vine({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox={`0 0 ${W} ${VINE_H}`} preserveAspectRatio="xMidYMin meet" aria-hidden>
      <path d={STEM} fill="none" stroke="#5f6e4c" strokeWidth="3.2" strokeLinecap="round" />
      {TENDRILS.map((t, i) => (
        <path
          key={i}
          d={`M${f(t.x)} ${t.y}c${t.flip ? -18 : 18} -6 ${t.flip ? -26 : 26} -22 ${t.flip ? -14 : 14} -30c${t.flip ? 6 : -6} -4 ${t.flip ? 10 : -10} 4 ${t.flip ? 4 : -4} 8`}
          fill="none"
          stroke="#7c8b6f"
          strokeWidth="1.4"
        />
      ))}
      {LEAVES.map((l, i) => (
        <path key={i} d="M0 0c7-9 21-11 30-4c-9 9-23 10-30 4z" fill={l.c} transform={`translate(${f(l.x)} ${l.y}) rotate(${l.a}) scale(${l.s})`} />
      ))}
      {BLOOMS.map((b, i) => (
        <g key={i} className="vine-bloom" data-at={b.at.toFixed(3)} transform={`translate(${f(b.x)} ${b.y})`}>
          <Bloom kind={b.kind} r={b.r} />
        </g>
      ))}
    </svg>
  );
}
