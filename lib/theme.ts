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

/**
 * Event cards (scene 8): each is a printed card on its own paper. Text roles are checked by npm run check against
 * both paper stops, and against the paper with its motif pattern laid over it at `motifAlpha`.
 * fg/muted: body text (≥ 4.5) · ink: small labels (≥ 4.5) · title: the event name, ≥ 40px (≥ 4.5 anyway)
 * accent: ornaments and fabric (decorative) · rule: the gold frame · motif: the pattern's ink.
 */
export interface EventPalette {
  paper: readonly [string, string];
  fg: string;
  muted: string;
  ink: string;
  title: string;
  accent: string;
  rule: string;
  motif: string;
}

export const eventPalettes = {
  mehendi: { paper: ['#F2F3DF', '#E2E7C4'], fg: '#2A2F25', muted: '#44462E', ink: '#3B4A1A', title: '#3F4D1E', accent: '#6B7A34', rule: '#9C8240', motif: '#4F5E2A' },
  haldi: { paper: ['#FCF2D4', '#F6E2A6'], fg: '#2A2F25', muted: '#55462A', ink: '#6E4306', title: '#5E3A06', accent: '#B07A0E', rule: '#A8843F', motif: '#6A4208' },
  sangeet: { paper: ['#FBE9EF', '#F2D3DF'], fg: '#2A2F25', muted: '#53384A', ink: '#7E1E4A', title: '#7C1C4B', accent: '#A3285F', rule: '#A8843F', motif: '#A3285F' },
  wedding: { paper: ['#841D1D', '#661313'], fg: '#F8EBD0', muted: '#EAD6B0', ink: '#F0D596', title: '#F3D892', accent: '#D9B25E', rule: '#D2AE62', motif: '#E3BF6E' },
  reception: { paper: ['#1D2645', '#131A30'], fg: '#EFE3C4', muted: '#D6C9A6', ink: '#D9C089', title: '#EFE3C4', accent: '#C9AE72', rule: '#C9AE72', motif: '#E8D9B5' },
} as const satisfies Record<string, EventPalette>;

/** How strongly the motif pattern prints on the paper (cards.css reads --ev-motif-alpha). */
export const motifAlpha = 0.14;

/** The date seal is ivory with dark ink on every card, light or dark. */
export const seal = { paper: '#FCF5E3', fg: '#2A2F25', ink: '#6E4306' } as const;

/** Colour a over b at alpha, as hex (for contrast checks of patterned paper). */
export function mix(a: string, b: string, alpha: number): string {
  const ch = (h: string, i: number) => parseInt(h.slice(i, i + 2), 16);
  return '#' + [1, 3, 5].map((i) => Math.round(ch(a, i) * alpha + ch(b, i) * (1 - alpha)).toString(16).padStart(2, '0')).join('');
}

export type PaletteKey = keyof typeof eventPalettes;

/**
 * Gold-foil stops for the names on a light sky. Decorative gold (#B89B5E) is 1.7:1 on dawn, unreadable, so the
 * foil is an inked gold that holds ≥ 3:1 (large text) at every stop. The moving specular band is transient.
 */
export const foilInk = ['#5E4718', '#7E6128', '#6A5021', '#8A6A2E'] as const;

/**
 * Spacing scale. Sections are sized to their content; `section` is the gap between one section's content and the
 * next (96px on a 390px phone, ~150px at 1440, capped at 160). Only the opening and the pinned story fill a screen.
 */
export const space = {
  section: 'clamp(6rem, 3.5rem + 6.5vw, 10rem)',
  block: 'clamp(1.25rem, 1rem + 1vw, 2rem)',
  column: '430px', // phone composition
  columnWide: '600px', // text column from 1024px up; the margins become garden
} as const;

/**
 * Text halos for the sections either side of a polarity flip (dusk → twilight), where the fixed sky changes from
 * light to dark under their text. Each text block carries a soft halo of its own background (globals.css).
 * The check models the halo as this colour at `alpha` over the other side's sky.
 */
export const scrim = { light: '#F3EBDD', dark: '#0E1424', alpha: 0.7 } as const;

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
      ...Object.fromEntries(Object.entries(space).map(([k, v]) => [`space-${kebab(k)}`, v])),
      'scrim-light': `color-mix(in srgb, ${scrim.light} ${scrim.alpha * 100 + 15}%, transparent)`,
      'scrim-dark': `color-mix(in srgb, ${scrim.dark} ${scrim.alpha * 100 + 15}%, transparent)`,
    }),
    ...Object.entries(stops).map(([n, s]) =>
      rule(`[data-light="${n}"],[data-stop="${n}"]`, { fg: s.fg, 'fg-muted': s.fgMuted, accent: s.accent, shadow: s.shadow, glow: s.glow }),
    ),
    ...Object.entries(eventPalettes).map(([n, p]) =>
      rule(`[data-palette="${n}"]`, {
        'ev-paper0': p.paper[0],
        'ev-paper1': p.paper[1],
        'ev-fg': p.fg,
        'ev-muted': p.muted,
        'ev-ink': p.ink,
        'ev-title': p.title,
        'ev-accent': p.accent,
        'ev-rule': p.rule,
        'ev-motif-alpha': String(motifAlpha),
      }),
    ),
  ].join('\n');
}
