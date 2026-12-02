// Language state (EN / TH) shared by the whole page.
// The provider lives in LanguageProvider.tsx; components read it with useLanguage() / useT().
import { createContext, useContext } from 'react';
import { STRINGS, type Strings } from './strings';

export type Lang = 'en' | 'th';
export const LANGS: readonly Lang[] = ['en', 'th'];
export const LANG_STORAGE_KEY = 'portfolio-lang';

export interface LanguageState {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

/** Default (no provider, e.g. in a unit test): English, and setLang does nothing. */
export const LanguageContext = createContext<LanguageState>({ lang: 'en', setLang: () => {} });

export const useLanguage = () => useContext(LanguageContext);

/** All UI text for the current language. Usage: `const t = useT(); t.hero.lead` */
export const useT = (): Strings => STRINGS[useLanguage().lang];

/** Saved choice → browser language (Thai → th) → English. Storage may be blocked: never throws. */
export function readInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'th') return saved;
  } catch {
    /* storage unavailable */
  }
  if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('th')) return 'th';
  return 'en';
}
