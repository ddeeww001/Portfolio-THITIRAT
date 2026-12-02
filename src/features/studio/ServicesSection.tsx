import React from 'react';
import { PhraseText } from '../../shared/components/PhraseText';
import { playHoverSound } from '../../shared/lib/SoundEffects';
import { useT } from '../../shared/i18n/language';

/** Tool names are product names, so they stay the same in both languages; text comes from i18n. */
const TOOLS: string[][] = [
  ['Figma', 'Canva', 'Affinity', 'User Flows', 'Wireframing'],
  ['React', 'TypeScript', 'JavaScript', 'HTML5/CSS3', 'Vite'],
  ['Java', 'Agile Thinking', 'Logical Reasoning', 'System Design', 'Git'],
];

export const ServicesSection: React.FC = () => {
  const t = useT().services;
  const services = t.items.map((item, i) => ({ ...item, number: String(i + 1).padStart(2, '0'), tools: TOOLS[i] ?? [] }));
  return (
    <section id="services" className="section services-section">
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        {/* Section Header */}
        <div style={{ textAlign: 'left', marginBottom: '72px' }}>
          <h2
            style={{
              fontSize: 'clamp(2.2rem, 5vw, 4rem)',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              marginBottom: '28px',
            }}
          >
            {t.title}
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '640px', fontSize: '1.1rem', lineHeight: 1.85 }}>
            <PhraseText text={t.lead} />
          </p>
        </div>

        {/* 3-Column Services Grid */}
        <div className="services-grid">
          {services.map((service) => (
            <div
              key={service.number}
              className="service-card interactive-hover"
              onMouseEnter={playHoverSound}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '24px',
                    borderBottom: '1px solid var(--border-subtle)',
                    paddingBottom: '16px',
                    gap: '10px',
                    flexWrap: 'wrap',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.4rem',
                      fontWeight: 800,
                      color: '#ffffff',
                    }}
                  >
                    {service.number}
                  </span>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--text-muted)',
                      background: 'rgba(255, 255, 255, 0.05)',
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-full)',
                      border: '1px solid var(--border-subtle)',
                      maxWidth: '100%',
                    }}
                  >
                    {service.subtitle}
                  </span>
                </div>

                <h3 className="service-card-title">
                  {service.title}
                </h3>

                <p
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.98rem',
                    lineHeight: 1.8,
                    marginBottom: '28px',
                  }}
                >
                  <PhraseText text={service.description} />
                </p>
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                  }}
                >
                  {service.tools.map((tool, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: '0.78rem',
                        fontFamily: 'var(--font-mono)',
                        color: '#ffffff',
                        background: 'rgba(255, 255, 255, 0.06)',
                        border: '1px solid var(--border-medium)',
                        padding: '4px 12px',
                        borderRadius: 'var(--radius-full)',
                      }}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
