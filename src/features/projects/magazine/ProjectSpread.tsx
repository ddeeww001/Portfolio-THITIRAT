import type { GalleryImage, ProjectData } from '../projectsData';
import { PhraseText } from '../../../shared/components/PhraseText';
import type { SpreadLayout } from './spreadLayouts';
import { playClickSound, playHoverSound } from '../../../shared/lib/SoundEffects';
import { useT } from '../../../shared/i18n/language';

interface ProjectSpreadProps {
  project: ProjectData;
  layout: SpreadLayout;
  /** 1-based story number. */
  number: number;
}

/** "Problem: …" → { label, text }. The first detail is the lede and is never split. */
const splitLabel = (line: string) => {
  const m = line.match(/^([^:]{1,24}):\s+(.*)$/);
  return m ? { label: m[1], text: m[2] } : { label: '', text: line };
};

const Figure = ({ shot, href, alt, eager }: { shot: GalleryImage; href?: string; alt: string; eager?: boolean }) => {
  const img = <img src={shot.src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
  return (
    <figure className="spread__figure">
      {href ? (
        <a className="spread__img" href={href} target="_blank" rel="noopener noreferrer" onClick={playClickSound} onMouseEnter={playHoverSound}>
          {img}
        </a>
      ) : (
        <span className="spread__img">{img}</span>
      )}
      <figcaption className="spread__caption">{shot.caption}</figcaption>
    </figure>
  );
};

/**
 * One project, fully laid out on the page (no modal). The DOM order is the reading order
 * — headline, lede, picture, details, more pictures, meta — so the single-column mobile
 * layout reads naturally; desktop layouts only rearrange these blocks with CSS grid areas.
 */
export const ProjectSpread = ({ project, layout, number }: ProjectSpreadProps) => {
  const t = useT().magazine;
  const no = String(number).padStart(2, '0');
  const mainLink = project.link?.[0];
  const role = Array.isArray(project.role) ? project.role.join(' • ') : project.role;
  const [lede, ...rest] = project.details;
  const details = rest.map(splitLabel);

  const coverSrc = project.image ?? project.gallery?.[0]?.src;
  const coverShot: GalleryImage | undefined = coverSrc
    ? project.gallery?.find((g) => g.src === coverSrc) ?? { src: coverSrc, caption: project.title }
    : undefined;
  const others = (project.gallery ?? []).filter((g) => g.src !== coverSrc);
  const groupPictures = layout === 'split' || layout === 'split-reverse';

  return (
    <article id={`project-${project.id}`} className={`spread spread--${layout}`} aria-labelledby={`project-${project.id}-title`}>
      <header className="spread__head">
        <p className="spread__kicker">
          <span className="spread__no" aria-hidden="true">{no}</span>
          <span>{project.tags?.[0] ?? 'Project'}</span>
          {project.date && <span>{project.date}</span>}
        </p>
        <h3 id={`project-${project.id}-title`} className="spread__title">{project.title}</h3>
      </header>

      {lede && <p className="spread__lede"><PhraseText text={lede} /></p>}

      {/* Split layouts keep every picture together in the picture column, so a second picture
          sits right under the first instead of after the whole text column. */}
      {groupPictures ? (
        <div className="spread__visual">
        {coverShot && (
          <div className="spread__media">
            <Figure shot={coverShot} href={coverShot.href ?? mainLink?.url} alt={project.title} eager={number === 1} />
          </div>
        )}

        {others.length > 0 && (
          <div className="spread__gallery">
            {others.map((shot) => (
              <Figure key={shot.src} shot={shot} href={shot.href ?? mainLink?.url} alt={shot.caption} />
            ))}
          </div>
        )}
        </div>
      ) : (
        <>
        {coverShot && (
          <div className="spread__media">
            <Figure shot={coverShot} href={coverShot.href ?? mainLink?.url} alt={project.title} eager={number === 1} />
          </div>
        )}
        </>
      )}

      {details.length > 0 && (
        <dl className="spread__details">
          {details.map((d, i) => (
            <div key={i} className="spread__detail">
              {d.label && <dt>{d.label}</dt>}
              <dd><PhraseText text={d.text} /></dd>
            </div>
          ))}
        </dl>
      )}

      {!groupPictures && others.length > 0 && (
        <div className="spread__gallery">
          {others.map((shot) => (
            <Figure key={shot.src} shot={shot} href={shot.href ?? mainLink?.url} alt={shot.caption} />
          ))}
        </div>
      )}

      <footer className="spread__meta">
        <dl className="spread__facts">
          <div>
            <dt>{t.role}</dt>
            <dd>{role}</dd>
          </div>
          {project.date && (
            <div>
              <dt>{t.date}</dt>
              <dd>{project.date}</dd>
            </div>
          )}
          {project.tags && project.tags.length > 0 && (
            <div>
              <dt>{t.tags}</dt>
              <dd>{project.tags.join(' · ')}</dd>
            </div>
          )}
        </dl>
        {project.link.length > 0 && (
          <p className="spread__links">
            <span className="spread__links-label">{t.links}</span>
            {project.link.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" onClick={playClickSound}>
                {l.label.replace(/^—\s*/, '')} ↗
              </a>
            ))}
          </p>
        )}
        <a className="spread__top" href="#contents">{t.toContents}</a>
      </footer>
    </article>
  );
};
