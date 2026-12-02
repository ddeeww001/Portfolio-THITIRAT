import { LANGS, useLanguage, useT } from '../../shared/i18n/language';
import { playClickSound, playHoverSound } from '../../shared/lib/SoundEffects';

/** EN | TH segmented switch in the navbar. Each option is a real button with aria-pressed. */
export const LanguageToggle = ({ compact = false }: { compact?: boolean }) => {
  const { lang, setLang } = useLanguage();
  const t = useT();
  return (
    <div className={`lang-toggle${compact ? ' lang-toggle--compact' : ''}`} role="group" aria-label={t.langToggle.label}>
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          className={`lang-toggle__btn${lang === code ? ' active' : ''}`}
          aria-pressed={lang === code}
          lang={code}
          title={code === 'th' ? 'ภาษาไทย' : 'English'}
          onMouseEnter={playHoverSound}
          onClick={() => {
            if (lang === code) return;
            playClickSound();
            setLang(code);
          }}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
};
