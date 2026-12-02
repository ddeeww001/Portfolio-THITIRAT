import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { LANG_STORAGE_KEY, LanguageContext, readInitialLang, type Lang } from './language';

/** Holds the current language, remembers it, and keeps <html lang> in sync (screen readers, fonts). */
export function LanguageProvider({ children, initial }: { children: ReactNode; initial?: Lang }) {
  const [lang, setLang] = useState<Lang>(() => initial ?? readInitialLang());

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      /* storage unavailable — the choice just isn't remembered */
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang }), [lang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
