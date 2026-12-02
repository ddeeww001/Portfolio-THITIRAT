import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import MagazineIssue from '../../../src/features/projects/magazine/MagazineIssue';
import { fits, pickSpreadLayouts, SPREAD_LAYOUTS } from '../../../src/features/projects/magazine/spreadLayouts';
import { projectsDatabase, type ProjectData } from '../../../src/features/projects/projectsData';
import { LanguageProvider } from '../../../src/shared/i18n/LanguageProvider';

const project = (over: Partial<ProjectData>): ProjectData => ({
  id: 1, title: 'P', date: '', role: 'r', details: ['lede'], link: [], ...over,
});

describe('MagazineIssue — projects as magazine spreads (no modal)', () => {
  it('shows every project in full on the page: lede, every detail, every picture, role and links', () => {
    const { container } = render(<MagazineIssue />);
    const spreads = container.querySelectorAll('article.spread');
    expect(spreads).toHaveLength(projectsDatabase.length);

    for (const p of projectsDatabase) {
      const spread = container.querySelector(`#project-${p.id}`)!;
      // every detail line is printed (labels split off into <dt>)
      for (const d of p.details.slice(1)) {
        const text = d.replace(/^[^:]{1,24}:\s+/, '');
        expect(spread.textContent, `${p.title}: ${d}`).toContain(text);
      }
      expect(spread.textContent).toContain(p.details[0]);
      // every gallery picture is on the page
      for (const g of p.gallery ?? []) expect(spread.querySelector(`img[src="${g.src}"]`), g.src).not.toBeNull();
      // every link is a visible text link
      const hrefs = [...spread.querySelectorAll('.spread__links a')].map((a) => a.getAttribute('href'));
      for (const l of p.link) expect(hrefs, l.url).toContain(l.url);
    }
    // nothing hidden behind a button / modal
    expect(screen.queryByRole('button', { name: /SEE MORE/i })).toBeNull();
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('reads in order inside every spread: headline → lede → picture → details → meta', () => {
    const { container } = render(<MagazineIssue />);
    const order = ['spread__head', 'spread__lede', 'spread__media', 'spread__details', 'spread__gallery', 'spread__meta'];
    for (const spread of container.querySelectorAll('article.spread')) {
      // split layouts group the pictures in .spread__visual (= media position in the order)
      const blocks = [...spread.children].map((el) =>
        el.classList.contains('spread__visual') ? 'spread__media' : order.find((c) => el.classList.contains(c)),
      );
      const ranks = blocks.map((b) => order.indexOf(b!));
      expect(ranks).toEqual([...ranks].sort((a, b) => a - b));
    }
  });

  it('captions sit under their picture, and pictures link out (per-picture link wins)', () => {
    const { container } = render(<MagazineIssue />);
    for (const fig of container.querySelectorAll('.spread__figure')) {
      expect(fig.lastElementChild?.tagName).toBe('FIGCAPTION');
    }
    const templates = container.querySelector(`#project-${projectsDatabase.find((p) => p.title === 'Design templates')!.id}`)!;
    expect(templates.querySelector('.spread__media a')?.getAttribute('href')).toBe('https://canva.link/y17pvr42brtzaw0');
  });

  it('contents list links to every spread, and topic filter narrows the issue', () => {
    const { container } = render(<MagazineIssue />);
    const toc = screen.getByRole('navigation', { name: 'In this issue' });
    const entries = within(toc).getAllByRole('link');
    expect(entries).toHaveLength(projectsDatabase.length);
    for (const a of entries) expect(container.querySelector(a.getAttribute('href')!)).not.toBeNull();

    fireEvent.click(within(toc).getByRole('button', { name: 'Hackathon' }));
    const hackathons = projectsDatabase.filter((p) => p.tags?.includes('Hackathon')).length;
    expect(container.querySelectorAll('article.spread')).toHaveLength(hackathons);
  });

  it('switches to Thai', () => {
    render(
      <LanguageProvider initial="th">
        <MagazineIssue />
      </LanguageProvider>,
    );
    expect(screen.getByRole('heading', { name: 'ผลงาน', level: 2 })).toBeTruthy();
    expect(screen.getByRole('navigation', { name: 'ในฉบับนี้' })).toBeTruthy();
    expect(screen.getAllByText('บทบาท').length).toBe(projectsDatabase.length);
  });
});

describe('spread layout picker (desktop has 7 layouts)', () => {
  it('offers more than 5 layouts', () => {
    expect(new Set(SPREAD_LAYOUTS).size).toBeGreaterThan(5);
  });

  it('never repeats the same layout twice in a row and only uses layouts the content can fill', () => {
    const layouts = pickSpreadLayouts(projectsDatabase);
    layouts.forEach((l, i) => {
      if (i > 0) expect(l).not.toBe(layouts[i - 1]);
      expect(fits(l, projectsDatabase[i]), `${projectsDatabase[i].title} → ${l}`).toBe(true);
    });
    expect(layouts[0]).toBe('cover');
    expect(new Set(layouts).size).toBe(SPREAD_LAYOUTS.length); // the real issue uses all 7 layouts
  });

  it('mosaic needs 3+ pictures; columns needs 3+ details', () => {
    const img = (n: number) => Array.from({ length: n }, (_, i) => ({ src: `/p${i}.webp`, caption: 'c' }));
    expect(fits('mosaic', project({ gallery: img(2) }))).toBe(false);
    expect(fits('mosaic', project({ gallery: img(3) }))).toBe(true);
    expect(fits('columns', project({ gallery: img(1), details: ['l', 'a: 1', 'b: 2'] }))).toBe(false);
    expect(fits('columns', project({ gallery: img(1), details: ['l', 'a: 1', 'b: 2', 'c: 3'] }))).toBe(true);
  });
});
