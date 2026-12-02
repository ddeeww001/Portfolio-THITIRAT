import { useT } from '../../shared/i18n/language';
import { PhraseText } from '../../shared/components/PhraseText';

/**
 * A short intro paragraph between the hero and the services (no heading).
 * The section is one full screen tall with the text centred, so while it is in view
 * nothing else is on screen — the next section appears only after scrolling further.
 */
export const StudioStatementSection = () => {
  const t = useT().statement;
  return (
    <section
      className="statement-section"
      style={{
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '96px 20px',
        background: 'transparent',
      }}
    >
      <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center', width: '100%' }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'clamp(0.92rem, 2.2vw, 1.15rem)', maxWidth: '720px', margin: '0 auto', lineHeight: 1.9, overflowWrap: 'break-word' }}>
          <PhraseText text={t.body} />
        </p>
      </div>
    </section>
  );
};
