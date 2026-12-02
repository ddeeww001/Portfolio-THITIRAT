import type { ProjectData } from '../projectsData';

/**
 * Desktop spread layouts (mobile always uses one single-column layout — see magazineIssue.css).
 * Each one keeps the same reading order: headline → lede → picture → details → more pictures → meta.
 *
 *  cover          big headline; lede beside a large picture; details in 3 newspaper columns
 *  split          picture left, text right (Z-pattern: picture first, then read right)
 *  split-reverse  text left, picture right
 *  columns        headline across, lede + picture, details in 3 columns, picture strip
 *  mosaic         large picture + stacked small pictures, text underneath
 *  statement      centred: the lede set large like a pull quote, picture, details in 2 columns
 *  index          compact: lede | details as label/text rows | picture
 */
export type SpreadLayout = 'cover' | 'split' | 'split-reverse' | 'columns' | 'mosaic' | 'statement' | 'index';

export const SPREAD_LAYOUTS: readonly SpreadLayout[] = [
  'cover',
  'split',
  'mosaic',
  'split-reverse',
  'columns',
  'statement',
  'index',
];

const imageCount = (p: ProjectData) => new Set([p.image, ...(p.gallery ?? []).map((g) => g.src)].filter(Boolean)).size;
const detailCount = (p: ProjectData) => Math.max(0, p.details.length - 1); // details[0] is the lede

/** Does this layout have enough content to look right? */
export function fits(layout: SpreadLayout, p: ProjectData): boolean {
  const images = imageCount(p);
  const details = detailCount(p);
  switch (layout) {
    case 'cover':
      return images >= 1 && details >= 2;
    case 'mosaic':
      return images >= 3;
    case 'columns':
      return details >= 3 && images >= 1;
    case 'index':
      return details >= 1;
    default: // split, split-reverse, statement work with any amount
      return true;
  }
}

/**
 * Pick a layout for every spread so the issue keeps changing rhythm:
 *  • the first spread is the cover (when the project can fill it)
 *  • otherwise, among the layouts this project can fill, take the one unused for the longest
 *    (never the same as the previous spread); ties go by the order of SPREAD_LAYOUTS.
 */
export function pickSpreadLayouts(projects: readonly ProjectData[]): SpreadLayout[] {
  const lastUsed = new Map<SpreadLayout, number>();
  const result: SpreadLayout[] = [];
  projects.forEach((p, i) => {
    const prev = result[i - 1];
    let layout: SpreadLayout;
    if (i === 0 && fits('cover', p)) {
      layout = 'cover';
    } else {
      const candidates = SPREAD_LAYOUTS.filter((l) => l !== prev && fits(l, p));
      layout =
        candidates.reduce<SpreadLayout | undefined>(
          (best, l) => (best === undefined || (lastUsed.get(l) ?? -1) < (lastUsed.get(best) ?? -1) ? l : best),
          undefined,
        ) ?? (prev === 'split' ? 'split-reverse' : 'split');
    }
    lastUsed.set(layout, i);
    result.push(layout);
  });
  return result;
}
