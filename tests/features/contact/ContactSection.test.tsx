import { render, screen, within } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Footer } from '../../../src/app/layout/Footer';
import { profileDatabase } from '../../../src/features/profile/profileData';
import { PUBLIC_PROFILE } from '../../../src/config/profile';

describe('Contact icons in the footer', () => {
  it('the footer is the contact area: © line + every contact icon, no "GET IN TOUCH" heading', () => {
    const { container } = render(<Footer />);
    const footer = container.querySelector('footer#contact')!;
    expect(footer).not.toBeNull();
    expect(footer.textContent).toContain(`© ${new Date().getFullYear()} ${profileDatabase.name}.`);
    expect(screen.queryByRole('heading')).toBeNull();
    expect(screen.queryByText(/GET IN TOUCH|ติดต่อฉัน/)).toBeNull();
  });

  it('shows contact channels as icons only, without printing private values', () => {
    const { container } = render(<Footer />);
    expect(container.textContent).not.toContain(profileDatabase.email);
    expect(container.textContent).not.toContain(profileDatabase.phone);

    const list = screen.getByRole('list', { name: 'Contact' });
    expect(within(list).getByRole('link', { name: 'Send email' })).toHaveAttribute('href', `mailto:${profileDatabase.email}`);
    expect(within(list).getByRole('link', { name: 'Call' })).toHaveAttribute('href', 'tel:0000000000');
    expect(within(list).getByRole('link', { name: 'Open Instagram' })).toBeInTheDocument();
    expect(within(list).getByRole('link', { name: 'Open Facebook' })).toBeInTheDocument();
    expect(within(list).getByRole('link', { name: 'Open Line' })).toHaveAttribute(
      'href',
      `https://line.me/ti/p/~${encodeURIComponent(PUBLIC_PROFILE.lineId)}`,
    );
  });

  it('no duplicate icons: exactly one email link and one GitHub link on the page', () => {
    render(<Footer />);
    expect(screen.getAllByRole('link', { name: 'Send email' })).toHaveLength(1);
    expect(screen.getAllByRole('link', { name: /^GitHub/ })).toHaveLength(1);
  });

  it('icons only: no GitHub username text, no boxed buttons', () => {
    const { container } = render(<Footer />);
    const gh = profileDatabase.socials.find((s) => s.label === 'GitHub')!;
    expect(screen.queryByText(gh.value)).toBeNull();
    expect(container.querySelector('.contact-links__btn--wide')).toBeNull();
  });

  it('has no copy-email button', () => {
    render(<Footer />);
    expect(screen.queryByRole('button', { name: /Copy email/i })).toBeNull();
  });
});
