import { profileDatabase } from '../../features/profile/profileData';
import { PhraseText } from '../../shared/components/PhraseText';
import { HERO_IMAGE } from '../../shared/constants';
import { useT } from '../../shared/i18n/language';
import './hero.css';

// Name comes from src/config/profile.ts (public profile data)
const [firstName = '', ...rest] = profileDatabase.name.toUpperCase().split(/\s+/);
const lastName = rest.join(' ');

export const HeroSection = () => {
  const t = useT().hero;

  return (
  <section id="home" className="section hero-section" style={{ minHeight: '92vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: '130px 20px 70px' }}>
    <div className="hero-layout">
      <div className="hero-layout__text">
        {/* Name with a small role badge pinned to its top-right corner */}
        <h1 className="hero-name-block animate-slide-up">
          <span className="hero-name-block__badge">UX/UI DESIGNER .</span>
          <span className="hero-name-block__name">
            {firstName}
            {lastName && <><br />{lastName}</>}
          </span>
        </h1>

        <p className="hero-layout__lead animate-fade-in-delay">
          <PhraseText text={t.lead} />
        </p>
      </div>

      {/* Portrait (transparent cut-out from turnpro.dev/th#talents) */}
      <div className="hero-layout__photo animate-fade-in-delay">
        <img src={HERO_IMAGE} alt={profileDatabase.name || 'Portrait'} width={600} height={1000} fetchPriority="high" />
      </div>
    </div>
  </section>
  );
};
