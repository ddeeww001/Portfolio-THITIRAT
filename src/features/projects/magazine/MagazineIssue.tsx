import { useMemo } from 'react';
import { localizeProject, projectsDatabase, type ProjectData } from '../projectsData';
import { ALL_FILTER, useFilteredList } from '../../../shared/hooks/useFilteredList';
import { FilterTabs } from '../../../shared/components/ListControls';
import { useLanguage, useT } from '../../../shared/i18n/language';
import { ProjectSpread } from './ProjectSpread';
import { pickSpreadLayouts } from './spreadLayouts';
import './magazineIssue.css';

const FILTERS = [ALL_FILTER, 'Hackathon', 'Design', 'Frontend', 'UX/UI'];
const matchesFilter = (p: ProjectData, filter: string) => !!p.tags?.some((t) => t.toLowerCase() === filter.toLowerCase());
const matchesSearch = () => true; // no search box in the magazine — browse by contents & topic

/**
 * The project section as a printed-magazine issue: masthead, standfirst, table of contents,
 * then every project as a full spread on the page (no "see more" modal needed).
 * The older card + modal components (ProjectCard / ProjectModal / showExperience) are kept.
 */
export default function MagazineIssue() {
  const { lang } = useLanguage();
  const t = useT();
  const items = useMemo(() => projectsDatabase.map((p) => localizeProject(p, lang)), [lang]);
  const list = useFilteredList({ items, matchesFilter, matchesSearch });
  const layouts = useMemo(() => pickSpreadLayouts(list.filtered), [list.filtered]);

  return (
    <div className="issue">
      {/* Masthead */}
      <header className="issue__masthead">
        <p className="issue__strip">
          <span>{t.magazine.issue}</span>
          <span>{t.magazine.count(list.filtered.length)}</span>
        </p>
        <h2 className="issue__title">{t.magazine.masthead}</h2>
        <p className="issue__standfirst">{t.work.lead}</p>
      </header>

      {/* Contents: numbered list → jumps to each spread */}
      <nav id="contents" className="issue__contents" aria-label={t.magazine.contents}>
        <div className="issue__contents-head">
          <h3 className="issue__contents-title">{t.magazine.contents}</h3>
          <FilterTabs options={FILTERS} active={list.activeFilter} onSelect={list.selectFilter} labels={t.work.filters} />
        </div>
        <ol className="issue__toc">
          {list.filtered.map((p, i) => (
            <li key={p.id}>
              <a href={`#project-${p.id}`}>
                <span className="issue__toc-no">{String(i + 1).padStart(2, '0')}</span>
                <span className="issue__toc-title">{p.title}</span>
                <span className="issue__toc-tag">{p.tags?.[0]}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {list.filtered.map((project, i) => (
        <ProjectSpread key={project.id} project={project} layout={layouts[i]} number={i + 1} />
      ))}
    </div>
  );
}
