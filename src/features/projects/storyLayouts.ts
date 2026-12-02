import type { StoryLayout } from './ProjectCard';

/**
 * Magazine rhythm, repeating every 5 stories: a full-width feature, two side-by-side stories
 * (image left, then image right), then two half-width stories next to each other.
 * If the list ends on the first half of a pair, that story becomes side-by-side instead,
 * so no row is left half empty.
 */
export const STORY_PATTERN: readonly StoryLayout[] = ['feature', 'left', 'right', 'half', 'half'];

export function storyLayouts(count: number): StoryLayout[] {
  return Array.from({ length: count }, (_, i) => {
    const layout = STORY_PATTERN[i % STORY_PATTERN.length];
    const firstOfPair = i % STORY_PATTERN.length === 3;
    return layout === 'half' && firstOfPair && i + 1 >= count ? 'left' : layout;
  });
}
