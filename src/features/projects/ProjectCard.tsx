import type { ProjectData } from './projectsData';
import { ProjectThumbnail } from './ProjectThumbnail';
import { playClickSound, playHoverSound } from '../../shared/lib/SoundEffects';
import { useT } from '../../shared/i18n/language';
import './projectCard.css';
import './magazine.css';

/**
 * Magazine "story" layouts (see magazine.css):
 *  - feature : full-width spread — big image, then standfirst / byline / pull quote in columns
 *  - left    : image on the left, text column on the right
 *  - right   : mirrored (text left, image right)
 *  - half    : half-width story, two sit side by side
 * Text never sits on top of an image, and every story reads top → bottom, left → right.
 */
export type StoryLayout = 'feature' | 'left' | 'right' | 'half';

interface ProjectCardProps {
  project: ProjectData;
  onQuickView: (project: ProjectData) => void;
  layout?: StoryLayout;
  /** Story number shown as the big "01" marker. */
  index?: number;
}

/** "Problem: …" → { label: 'Problem', text: '…' }. details[0] is the summary and is never split. */
const splitLabel = (line: string) => {
  const m = line.match(/^([^:]{1,24}):\s+(.*)$/);
  return m ? { label: m[1], text: m[2] } : { label: '', text: line };
};

export const ProjectCard = ({ project, onQuickView, layout = 'left', index = 0 }: ProjectCardProps) => {
  const t = useT().work;
  const mainLink = project.link?.[0];
  const role = Array.isArray(project.role) ? project.role.join(' • ') : project.role;
  // Local image first (card image, else the first gallery screenshot). The microlink screenshot
  // service is only a last resort: it is slow, external and rate-limited (5 requests/day free).
  const cover = project.image ?? project.gallery?.[0]?.src;
  const caption = project.gallery?.find((g) => g.src === cover)?.caption;
  const summary = project.details?.[0];
  const quote = layout === 'feature' && project.details.length > 1 ? splitLabel(project.details[1]) : null;
  const kicker = [project.tags?.[0] ?? 'Project', project.date].filter(Boolean).join(' · ');
  const number = String(index + 1).padStart(2, '0');

  const picture = mainLink ? (
    /* The picture IS the link: click → the project's website / main link (no separate LIVE button) */
    <a
      className="project-card__thumb project-card__thumb--link story__media"
      href={mainLink.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.openLink(mainLink.label, project.title)}
      onClick={playClickSound}
      onMouseEnter={playHoverSound}
    >
      {cover ? (
        <img className="project-card__image" src={cover} alt={project.title} loading="lazy" decoding="async" />
      ) : (
        <ProjectThumbnail url={mainLink.url} title={project.title} label={mainLink.label} />
      )}
      <span className="project-card__thumb-hint" aria-hidden="true">{mainLink.label} ↗</span>
    </a>
  ) : (
    <div className="project-card__thumb story__media">
      {cover && <img className="project-card__image" src={cover} alt={project.title} loading="lazy" decoding="async" />}
    </div>
  );

  const seeMore = (
    <button
      className="btn btn--primary story__more"
      onClick={() => {
        playClickSound();
        onQuickView(project);
      }}
      onMouseEnter={playHoverSound}
    >
      {t.seeMore}
    </button>
  );

  const tags = project.tags && project.tags.length > 0 && (
    <ul className="project-card__tags" aria-label="Tags">
      {project.tags.map((tag) => (
        <li key={tag} className="chip chip--tag">
          {tag}
        </li>
      ))}
    </ul>
  );

  const header = (
    <header className="story__head">
      <div className="story__eyebrow">
        <span className="story__no" aria-hidden="true">{number}</span>
        <span className="story__kicker">{kicker}</span>
      </div>
      <h3 className="project-card__title story__title">{project.title}</h3>
    </header>
  );

  const byline = (
    <p className="project-card__role story__byline">
      <span className="story__byline-label">{t.role}</span>
      {role}
    </p>
  );

  return (
    <article className={`project-card story story--${layout}`}>
      {layout === 'feature' ? (
        <>
          {header}
          <figure className="story__figure">
            {picture}
            {caption && <figcaption className="story__caption">{caption}</figcaption>}
          </figure>
          <div className="story__columns">
            <div className="story__col">
              {summary && <p className="project-card__desc story__standfirst">{summary}</p>}
            </div>
            <div className="story__col">
              {byline}
              {tags}
              {seeMore}
            </div>
            {quote && (
              <blockquote className="story__quote">
                {quote.label && <span className="story__quote-label">{quote.label}</span>}
                <p>{quote.text}</p>
              </blockquote>
            )}
          </div>
        </>
      ) : (
        <>
          <figure className="story__figure">
            {picture}
            {caption && layout !== 'half' && <figcaption className="story__caption">{caption}</figcaption>}
          </figure>
          <div className="story__body">
            {header}
            {summary && <p className="project-card__desc story__standfirst">{summary}</p>}
            {byline}
            {tags}
            {seeMore}
          </div>
        </>
      )}
    </article>
  );
};
