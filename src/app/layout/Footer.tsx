import { hasContactChannels, profileDatabase } from '../../features/profile/profileData';
import { ContactLinks } from '../../features/contact/ContactSection';

/**
 * Footer = the contact area: © line on the left, every contact icon on the right.
 * id="contact" so the navbar "Contact" link scrolls here.
 */
export const Footer = () => (
  <footer id="contact" className="footer" style={{ borderTop: '1px solid var(--border-subtle)', padding: '40px 20px', background: 'transparent' }}>
    <div className="footer-content" style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>
        © {new Date().getFullYear()}{profileDatabase.name && ` ${profileDatabase.name}.`}
      </p>
      {hasContactChannels && <ContactLinks />}
    </div>
  </footer>
);
