'use client';
import { createContext, useContext } from 'react';
import { wedding } from '@/content/wedding';
import type { L, Lang, UiKey } from '@/content/types';
import { fill, fmtDate, tr } from '@/lib/i18n';

export const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: wedding.defaultLang,
  setLang: () => {},
});

/** t: localise a content field · s: UI string with {placeholders} · date: format in the wedding's timezone. */
export function useLang() {
  const { lang, setLang } = useContext(LangContext);
  return {
    lang,
    setLang,
    t: (l: L) => tr(l, lang),
    s: (k: UiKey, vars?: Record<string, string>) => fill(tr(wedding.strings[k], lang), vars),
    date: (iso: string, o: Intl.DateTimeFormatOptions) => fmtDate(iso, lang, wedding.timezone, o),
  };
}
