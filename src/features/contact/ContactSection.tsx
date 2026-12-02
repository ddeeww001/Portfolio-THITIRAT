import React from 'react';
import { profileDatabase } from '../profile/profileData';
import { MailIcon, PhoneIcon } from '../../shared/components/ContactIcons';
import { socialIcons } from './socialIcons';
import { useT } from '../../shared/i18n/language';

/**
 * Contact channels as a compact row of icon links (shown in the footer).
 * Icons only — no email, phone or handle is printed as text.
 */
export const ContactLinks: React.FC = () => {
  const { email, phone, socials } = profileDatabase;
  const t = useT().contact;

  return (
    <ul className="contact-links" aria-label={t.label}>
      {email && (
        <li>
          <a className="contact-links__btn" href={`mailto:${email}`} aria-label={t.email} title={t.email}>
            <MailIcon />
          </a>
        </li>
      )}
      {phone && (
        <li>
          <a className="contact-links__btn" href={`tel:${phone.replace(/[^\d+]/g, '')}`} aria-label={t.call} title={t.call}>
            <PhoneIcon />
          </a>
        </li>
      )}
      {socials.map((social) => {
        const Icon = socialIcons[social.label];
        const isGitHub = social.label === 'GitHub';
        return (
          <li key={social.label}>
            <a
              className="contact-links__btn"
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={isGitHub ? `GitHub: ${social.value}` : t.open(social.label)}
              title={social.label}
            >
              {Icon ? <Icon /> : social.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
};
