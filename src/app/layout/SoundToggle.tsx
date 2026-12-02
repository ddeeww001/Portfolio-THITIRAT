import { useT } from '../../shared/i18n/language';

interface SoundToggleProps {
  active: boolean;
  onToggle: () => void;
  /** Compact variant used in the mobile controls. */
  compact?: boolean;
}

export const SoundToggle = ({ active, onToggle, compact = false }: SoundToggleProps) => {
  const t = useT().sound;
  return (
    <button
      className={`sound-toggle-btn${compact ? ' mobile-sound-btn' : ''}`}
      onClick={onToggle}
      title={t.title}
    >
      <div className={`sound-waves ${active ? 'active' : ''}`}>
        <div className="sound-bar" />
        <div className="sound-bar" />
        <div className="sound-bar" />
        <div className="sound-bar" />
      </div>
      {compact ? (
        <span className="mobile-sound-text">{active ? t.onShort : t.offShort}</span>
      ) : (
        <span>{active ? t.on : t.off}</span>
      )}
    </button>
  );
};
