import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { STRINGS } from '../../src/shared/i18n/strings';
import { LanguageProvider } from '../../src/shared/i18n/LanguageProvider';
import { LANG_STORAGE_KEY, readInitialLang } from '../../src/shared/i18n/language';
import { Navbar } from '../../src/app/layout/Navbar';
import ShowExperience from '../../src/features/projects/showExperience';
import { localizeProject, projectsDatabase } from '../../src/features/projects/projectsData';

/** Every key path of an object, e.g. "nav.home", "services.items.0.title". */
const keyPaths = (obj: unknown, prefix = ''): string[] =>
  obj && typeof obj === 'object'
    ? Object.entries(obj).flatMap(([k, v]) => keyPaths(v, prefix ? `${prefix}.${k}` : k))
    : [prefix];

describe('EN / TH language switch', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.lang = 'en';
  });

  it('Thai has exactly the same text keys as English (nothing missing)', () => {
    expect(keyPaths(STRINGS.th).sort()).toEqual(keyPaths(STRINGS.en).sort());
  });

  it('the navbar toggle switches the menu to Thai, sets <html lang> and remembers the choice', () => {
    render(
      <LanguageProvider initial="en">
        <Navbar />
      </LanguageProvider>,
    );
    expect(screen.getByRole('button', { name: 'Project' })).toBeTruthy();

    const toggle = screen.getAllByRole('group', { name: STRINGS.en.langToggle.label })[0];
    fireEvent.click(within(toggle).getByRole('button', { name: 'TH' }));

    expect(screen.getByRole('button', { name: 'ผลงาน' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Project' })).toBeNull();
    expect(document.documentElement.lang).toBe('th');
    expect(localStorage.getItem(LANG_STORAGE_KEY)).toBe('th');
    expect(within(toggle).getByRole('button', { name: 'TH' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('a saved choice wins on the next visit', () => {
    localStorage.setItem(LANG_STORAGE_KEY, 'th');
    expect(readInitialLang()).toBe('th');
    localStorage.setItem(LANG_STORAGE_KEY, 'en');
    expect(readInitialLang()).toBe('en');
  });

  it('project stories switch to Thai (title, summary, role, button)', () => {
    render(
      <LanguageProvider initial="th">
        <ShowExperience />
      </LanguageProvider>,
    );
    expect(screen.getByRole('heading', { name: /PokéTrade : แพลตฟอร์ม/ })).toBeTruthy();
    expect(screen.getAllByRole('button', { name: 'ดูเพิ่มเติม' }).length).toBe(projectsDatabase.length);
    expect(screen.getByRole('heading', { name: /ผลงานเด่น/ })).toBeTruthy();
  });

  it('localizeProject falls back to English for anything without a Thai version', () => {
    const p = projectsDatabase.find((x) => x.title === 'YOUNG DEV HACKATHON')!;
    const th = localizeProject(p, 'th');
    expect(th.title).toBe('YOUNG DEV HACKATHON'); // no Thai title → English kept
    expect(th.role).toBe('สตาฟและพี่เลี้ยงด้านการออกแบบ');
    expect(localizeProject(p, 'en')).toBe(p);
  });
});
