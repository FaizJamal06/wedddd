/**
 * Design tokens: the single source for the page CSS (themeCss) and for scripts/check.ts (contrast).
 * Plain TS only (no enums), so Node can run it with --experimental-strip-types.
 */

export const palette = {
  parchment: '#F3EBDD',
  moss: '#3E4A36',
  sage: '#7C8B6F',
  gold: '#B89B5E',
  blush: '#D9A5A0',
  ink: '#2A2F25',
  goldInk: '#7A5F2A',
  sageInk: '#566349',
  roseInk: '#9A4F49',
  champagne: '#E8D9B5',
} as const;

export type StopName = 'predawn' | 'dawn' | 'day' | 'afternoon' | 'golden' | 'dusk' | 'twilight' | 'night';

export interface Stop {
  /** Sky gradient, viewport top → bottom. Text in the scene can sit over any of these. */
  sky: readonly [string, string, string];
  fg: string;
  fgMuted: string;
  /** Text-safe accent (labels, links). Decorative gold uses palette.gold. */
  accent: string;
  shadow: string;
  /** Colour of the sun glow and light rays on the stage (decorative, no contrast role). */
  glow: string;
}

export const stops: Record<StopName, Stop> = {
  // The gate only. The scroll arc starts at dawn.
  predawn: { sky: ['#121631', '#1F2647', '#2B3152'], fg: '#E8D9B5', fgMuted: '#CFC4AA', accent: '#C9AE72', shadow: '#0B0F18', glow: '#E2A15A' },
  dawn: { sky: ['#F6E6BE', '#F4DDA6', '#F3EBDD'], fg: '#3E4A36', fgMuted: '#4F5B43', accent: '#6E5524', shadow: '#5A4320', glow: '#FFF0C8' },
  day: { sky: ['#EEF0E6', '#F1EEE0', '#F3EBDD'], fg: '#2A2F25', fgMuted: '#4F5B43', accent: '#6E5524', shadow: '#3A3A2E', glow: '#FFFBEF' },
  afternoon: { sky: ['#F7E9D2', '#F3DFCB', '#F0D6C2'], fg: '#2A2F25', fgMuted: '#54473D', accent: '#8A4640', shadow: '#5A3A30', glow: '#FFE6CC' },
  golden: { sky: ['#F2C98A', '#ECB57E', '#F3E2C7'], fg: '#2A2F25', fgMuted: '#3E3524', accent: '#5E3A0E', shadow: '#6A3E15', glow: '#FFD08A' },
  dusk: { sky: ['#D9A08A', '#E3B398', '#EFCDB3'], fg: '#2A2F25', fgMuted: '#3B2925', accent: '#5E2620', shadow: '#3A1C1C', glow: '#FFC6A6' },
  twilight: { sky: ['#17242A', '#1F3634', '#30393A'], fg: '#E8D9B5', fgMuted: '#CFC4AA', accent: '#C9AE72', shadow: '#0A1214', glow: '#B9D3C8' },
  night: { sky: ['#0E1424', '#141B2B', '#1D2440'], fg: '#E8D9B5', fgMuted: '#CFC4AA', accent: '#C9AE72', shadow: '#000000', glow: '#E8D9B5' },
};

/** Sky order through the scroll. Monotonic: each stop appears once, later stops fade in on top of earlier ones. */
export const arc: readonly StopName[] = ['dawn', 'day', 'afternoon', 'golden', 'dusk', 'twilight', 'night'];

export const eventPalettes = {
  mehendi: { accent: '#4F5E2A', tint: '#E4E6CF', fg: '#2A2F25' },
  haldi: { accent: '#B07A0E', tint: '#F7E7B8', fg: '#2A2F25' },
  sangeet: { accent: '#A3285F', tint: '#F2D9E2', fg: '#2A2F25' },
  wedding: { accent: '#8E1C1C', tint: '#F1DCCB', fg: '#2A2F25' },
  reception: { accent: '#C9AE72', tint: '#1B2340', fg: '#E8D9B5' },
} as const;

export type PaletteKey = keyof typeof eventPalettes;

/**
 * Gold-foil stops for the names on a light sky. Decorative gold (#B89B5E) is 1.7:1 on dawn, unreadable, so the
 * foil is an inked gold that holds ≥ 3:1 (large text) at every stop. The moving specular band is transient.
 */
export const foilInk = ['#5E4718', '#7E6128', '#6A5021', '#8A6A2E'] as const;

/** Relative luminance (WCAG 2.x). */
export function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export const contrast = (a: string, b: string): number => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

/** Light text on a dark sky. Where neighbouring stops flip polarity, the sky crossfade is shortened and spaced (see LightArc). */
export const isDark = (s: StopName): boolean => luminance(stops[s].fg) > luminance(stops[s].sky[1]);

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());

/** CSS custom properties for the palette, every light stop and every event palette. Injected once in the root layout. */
export function themeCss(): string {
  const rule = (sel: string, vars: Record<string, string>) =>
    `${sel}{${Object.entries(vars).map(([k, v]) => `--${k}:${v}`).join(';')}}`;
  return [
    rule(':root', {
      ...Object.fromEntries(Object.entries(palette).map(([k, v]) => [`c-${kebab(k)}`, v])),
      ...Object.fromEntries(stops.predawn.sky.map((v, i) => [`pd${i}`, v])), // gate + preloader ground
      ...Object.fromEntries(foilInk.map((v, i) => [`foil-${i}`, v])),
    }),
    ...Object.entries(stops).map(([n, s]) =>
      rule(`[data-light="${n}"],[data-stop="${n}"]`, { fg: s.fg, 'fg-muted': s.fgMuted, accent: s.accent, shadow: s.shadow, glow: s.glow }),
    ),
    ...Object.entries(eventPalettes).map(([n, p]) =>
      rule(`[data-palette="${n}"]`, { 'ev-accent': p.accent, 'ev-tint': p.tint, 'ev-fg': p.fg }),
    ),
  ].join('\n');
}
