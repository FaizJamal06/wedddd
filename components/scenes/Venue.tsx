'use client';
/**
 * Scene 9 · Venue (STORYBOARD.md). A printed map card in the card system: double gold rule, paisley corners, an
 * illustrated (placeholder) map of the lake city with the route from the airport drawing itself as the scene
 * scrolls, the venue's chhatri pin landing at its end. Then the venue, its address and Open in Google Maps.
 * Reduced motion: the route is drawn and the pin is in place.
 */
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/motion';
import { IconVenue, PaisleyCorner } from '../art/ornaments';
import { useLang } from '../lang';
import type { SceneProps } from './props';
import './closing.css';

const ROUTE = 'M282 196C258 188 250 170 226 166S180 170 170 150S176 116 150 104S108 100 98 82';

function MapArt() {
  return (
    <svg className="vn-map" viewBox="0 0 320 220" aria-hidden>
      <g fill="none" stroke="#b9a57c" strokeWidth=".9">
        <path d="M0 34q30-16 58-4t56-8t60 6t66-10t80 8" />
        <path d="M0 46q34-12 64-2t60-8t58 8t70-6t68 6" strokeDasharray="2 3" />
      </g>
      <path d="M40 118C30 96 52 76 78 74C104 72 118 92 116 112C114 132 132 146 124 166C116 188 82 190 64 176C48 164 50 140 40 118Z" fill="#a9cbc6" />
      <g stroke="#f7f1e3" strokeLinecap="round" opacity=".8">
        <path d="M60 108h18M70 120h22M62 134h14M80 150h18M70 164h12" />
      </g>
      <ellipse cx="84" cy="132" rx="9" ry="5" fill="#f7f1e3" stroke="#7a5f2a" strokeWidth=".7" />
      <path d="M80 131a4 4 0 0 1 8 0z" fill="#7a5f2a" />
      <g fill="none" stroke="#c9b48a" strokeWidth="3.2" strokeLinecap="round">
        <path d="M320 196H282M226 166C238 150 252 136 290 128M170 150C190 186 230 206 236 220M150 104C160 80 190 64 220 60" />
      </g>
      <g fill="none" stroke="#fbf6ea" strokeWidth="1.2" strokeLinecap="round">
        <path d="M320 196H282M226 166C238 150 252 136 290 128M170 150C190 186 230 206 236 220M150 104C160 80 190 64 220 60" />
      </g>
      <g fill="#e3d4b2" stroke="#9c8250" strokeWidth=".5">
        {[[132, 120], [140, 128], [148, 120], [138, 138], [150, 134], [158, 142], [146, 146], [160, 126]].map(([x, y]) => (
          <rect key={x + y} x={x} y={y} width="6" height="5" />
        ))}
      </g>
      <g stroke="#7a5f2a" strokeWidth=".8" fill="#f7f1e3">
        <path d="M118 96h22v-8h-22z" />
        <path d="M121 88a4 4 0 0 1 8 0zM131 88a4 4 0 0 1 8 0z" />
      </g>
      <g fill="none" stroke="#9c8250" strokeWidth=".9">
        <path d="M232 48l14-14l14 14M238 48v-6h16v6" />
        <path d="M244 34v-5" />
      </g>
      <g transform="translate(290 198) rotate(-30)" fill="#5a4a2c">
        <path d="M-9 0h18M0-2v-4l7 4M0 2v4l7-4M-8-3l2 3l-2 3" stroke="#5a4a2c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      <g transform="translate(36 186)" fill="none" stroke="#7a5f2a" strokeWidth=".8">
        <circle r="13" />
        <path d="M0-17L3 0L0 17L-3 0Z" fill="#7a5f2a" fillOpacity=".25" />
        <path d="M-17 0L0 3L17 0L0-3Z" />
        <text y="-20" textAnchor="middle" fontSize="7" fill="#7a5f2a" stroke="none" fontWeight="600">
          N
        </text>
      </g>
      <path className="vn-route-bed" d={ROUTE} />
      <path className="vn-route" d={ROUTE} pathLength={1} />
      <g transform="translate(98 82)">
        <g className="vn-pin">
        <circle r="13" fill="#fdf6e4" stroke="#a8843f" strokeWidth="1.4" />
        <circle r="16.5" fill="none" stroke="#a8843f" strokeWidth=".7" strokeDasharray="1.5 2" />
        <path d="M0-8.5v2M-5-1.5C-5-4.5-3-6.4 0-6.4S5-4.5 5-1.5zM-6.5-1.5h13M-5-1.5v7M5-1.5v7M-7 5.5h14" fill="none" stroke="#7a2a1f" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

export default function Venue({ main }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);
  const { t, s } = useLang();
  const maps = `https://www.google.com/maps/search/?api=1&query=${main.venue.lat},${main.venue.lng}`;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ scrollTrigger: { trigger: '.vn-map', start: 'top 80%', end: 'bottom 45%', scrub: 0.6 } })
          .fromTo('.vn-route', { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', duration: 1 })
          .fromTo('.vn-pin', { scale: 0.2, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, ease: 'back.out(2)', duration: 0.25 }, 0.9);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="vn">
      <h2 className="sh t-display">{s('venueTitle')}</h2>
      <article className="vn-card paper" aria-labelledby="vn-name">
        <PaisleyCorner className="vn-corner vn-corner-l" />
        <PaisleyCorner className="vn-corner vn-corner-r" />
        <MapArt />
        <h3 id="vn-name" className="vn-name">
          <IconVenue />
          {t(main.venue.name)}
        </h3>
        <p className="vn-addr">{t(main.venue.address)}</p>
        <a className="vn-open" href={maps} target="_blank" rel="noopener noreferrer">
          {s('openMaps')}
        </a>
      </article>
    </div>
  );
}
