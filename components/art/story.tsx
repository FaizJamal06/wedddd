/**
 * Drawn placeholders for the Our Story polaroids (slots story.ch1–ch4) and the small keepsakes that drift over
 * each one. All in the palette, 400×500 for photos. Real photographs replace them through <Slot>.
 */
import type { ReactNode } from 'react';
const books = (y: number, seed: number) => {
  const colors = ['#7c8b6f', '#b89b5e', '#d9a5a0', '#3e4a36', '#9a4f49', '#e8d9b5', '#566349'];
  let x = 34;
  const out: ReactNode[] = [];
  for (let i = 0; x < 366; i++) {
    const w = 12 + ((i * 7 + seed * 5) % 14);
    const h = 56 + ((i * 13 + seed * 3) % 26);
    out.push(<rect key={i} x={x} y={y - h} width={w - 2} height={h} fill={colors[(i + seed) % colors.length]} rx="1.5" />);
    x += w;
  }
  return out;
};

function Library() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="400" height="500" fill="#e9d9bc" />
      <rect x="250" y="0" width="150" height="210" fill="#fff4d8" />
      <path d="M250 0H400V210L180 500H60Z" fill="#fff6e0" opacity=".35" />
      {[150, 260, 370, 480].map((y, i) => (
        <g key={y}>
          {books(y, i)}
          <rect x="24" y={y} width="352" height="10" fill="#8a6a4a" />
        </g>
      ))}
    </svg>
  );
}

function Hampi() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="st-hampi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6dfb2" />
          <stop offset="1" stopColor="#f0b088" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#st-hampi)" />
      <circle cx="270" cy="250" r="46" fill="#fff0c4" />
      <path d="M0 330C60 250 120 280 170 300C230 240 300 230 400 300V500H0Z" fill="#c98e62" />
      <path d="M232 262h36v-16h-28zm6-16h24v-14h-20zm5-14h14v-12h-10zm3-12h8v-10h-6z" fill="#7a503c" />
      <path d="M0 400C70 340 150 360 210 380C280 330 340 340 400 380V500H0Z" fill="#b07852" />
      <ellipse cx="90" cy="470" rx="120" ry="70" fill="#8e5e44" />
      <ellipse cx="330" cy="480" rx="110" ry="60" fill="#7e5240" />
    </svg>
  );
}

function Rooftop() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="st-roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2c7a0" />
          <stop offset=".55" stopColor="#d99a8c" />
          <stop offset=".56" stopColor="#8fa9a3" />
          <stop offset="1" stopColor="#6f8d88" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#st-roof)" />
      <path d="M40 276V236h30v-14q15-26 30 0v14h60v-30q20-34 40 0v30h70v-14q15-26 30 0v14h40v40Z" fill="#f3e6cc" />
      <path d="M40 280h320" stroke="#f3e6cc" strokeOpacity=".5" strokeWidth="4" strokeDasharray="18 10" />
      <path d="M60 300h280M90 318h220" stroke="#f3e6cc" strokeOpacity=".3" strokeWidth="3" strokeDasharray="14 12" />
      <path d="M0 40Q200 120 400 40" fill="none" stroke="#5a4232" strokeWidth="1.5" />
      {[30, 80, 130, 180, 230, 280, 330, 375].map((x, i) => (
        <circle key={x} cx={x} cy={46 + Math.sin((x / 400) * Math.PI) * 38} r="6" fill="#ffd27a" opacity={0.8 + (i % 2) * 0.2} />
      ))}
      <rect y="420" width="400" height="80" fill="#e9d3ae" />
      <rect y="412" width="400" height="10" fill="#d4b98c" />
    </svg>
  );
}

function Garden() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="400" height="500" fill="#dfe3cf" />
      <path d="M0 360H400V500H0Z" fill="#b9c4a2" />
      <path d="M90 470V230A110 110 0 0 1 310 230V470" fill="none" stroke="#e8961e" strokeWidth="14" strokeDasharray="0.1 14" strokeLinecap="round" />
      <path d="M104 470V232A96 96 0 0 1 296 232V470" fill="none" stroke="#fbf5e6" strokeWidth="7" strokeDasharray="0.1 11" strokeLinecap="round" />
      {[150, 200, 250].map((x) => (
        <path key={x} d={`M${x} 150V${250 + (x % 3) * 10}`} stroke="#e8961e" strokeWidth="8" strokeDasharray="0.1 10" strokeLinecap="round" />
      ))}
      {[40, 360].map((x) => (
        <g key={x}>
          <rect x={x - 6} y="380" width="12" height="70" fill="#8a6a4a" />
          <circle cx={x} cy="372" r="12" fill="#ffd27a" opacity=".85" />
        </g>
      ))}
    </svg>
  );
}

export const storyArt = [Library, Hampi, Rooftop, Garden];

/** Keepsakes: a library card, a ticket stub, a pressed marigold, two rings. */
export function Keepsake({ i }: { i: number }) {
  switch (i % 4) {
    case 0:
      return (
        <svg viewBox="0 0 90 60" aria-hidden>
          <rect x="1" y="1" width="88" height="58" rx="2" fill="#fbf5e6" stroke="#d8c9a8" />
          {[16, 26, 36, 46].map((y) => (
            <path key={y} d={`M10 ${y}H80`} stroke="#9a4f49" strokeOpacity=".35" />
          ))}
          <circle cx="66" cy="22" r="11" fill="none" stroke="#9a4f49" strokeOpacity=".6" strokeWidth="2" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 90 46" aria-hidden>
          <path d="M2 2H88V16A7 7 0 0 0 88 30V44H2V30A7 7 0 0 0 2 16Z" fill="#e9b7a8" />
          <path d="M66 4V42" stroke="#fbf5e6" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="12" y="14" width="40" height="5" fill="#fbf5e6" opacity=".7" />
          <rect x="12" y="25" width="28" height="4" fill="#fbf5e6" opacity=".5" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 70 90" aria-hidden opacity=".9">
          <path d="M35 46C33 62 36 74 30 88" stroke="#6f7f5c" strokeWidth="2" fill="none" />
          <path d="M33 66C22 60 16 64 12 70C20 72 28 72 33 66Z" fill="#6f7f5c" />
          <circle cx="35" cy="30" r="20" fill="#e3922c" />
          {Array.from({ length: 12 }, (_, k) => (
            <circle key={k} cx={35 + 15 * Math.cos((k / 12) * 6.283)} cy={30 + 15 * Math.sin((k / 12) * 6.283)} r="6" fill="#f0a940" />
          ))}
          <circle cx="35" cy="30" r="8" fill="#f6c260" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 80 60" aria-hidden>
          <circle cx="32" cy="32" r="18" fill="none" stroke="#c9a46a" strokeWidth="5" />
          <circle cx="50" cy="28" r="18" fill="none" stroke="#b89b5e" strokeWidth="5" />
          <circle cx="50" cy="10" r="4" fill="#fbf5e6" />
        </svg>
      );
  }
}
