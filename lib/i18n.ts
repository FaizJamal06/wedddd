import type { L, Lang } from '@/content/types';

const locales: Record<Lang, string> = { en: 'en-IN', hi: 'hi-IN', ta: 'ta-IN', ar: 'ar' };

export const dirOf = (lang: Lang): 'ltr' | 'rtl' => (lang === 'ar' ? 'rtl' : 'ltr');

/** Localised text with English fallback. */
export const tr = (l: L, lang: Lang): string => l[lang] ?? l.en;

/** Fills `{name}` placeholders. Unknown keys are left visible so they get noticed. */
export const fill = (s: string, vars: Record<string, string> = {}): string =>
  s.replace(/\{(\w+)\}/g, (m, k: string) => vars[k] ?? m);

/** Formats an ISO instant in the wedding's timezone and the reader's language. */
export const fmtDate = (iso: string, lang: Lang, timeZone: string, o: Intl.DateTimeFormatOptions): string =>
  new Intl.DateTimeFormat(locales[lang], { timeZone, ...o }).format(new Date(iso));
