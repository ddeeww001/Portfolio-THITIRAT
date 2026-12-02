import { useCallback, useMemo, useState } from 'react';
import { localizeProject, projectsDatabase, type ProjectData } from './projectsData';
import { ProjectModal } from './ProjectModal';
import { ProjectCard } from './ProjectCard';
import { storyLayouts } from './storyLayouts';
import { ALL_FILTER, useFilteredList } from '../../shared/hooks/useFilteredList';
import { EmptyState, FilterTabs, SearchBox } from '../../shared/components/ListControls';
import { useLanguage, useT } from '../../shared/i18n/language';
import './experience.css';
import './magazine.css';

const FILTERS = [ALL_FILTER, 'Hackathon', 'Design', 'Frontend', 'UX/UI'];

const matchesFilter = (project: ProjectData, filter: string) =>
  !!project.tags?.some((t) => t.toLowerCase() === filter.toLowerCase());

const matchesSearch = (project: ProjectData, q: string) =>
  project.title.toLowerCase().includes(q) ||
  project.role.toString().toLowerCase().includes(q) ||
  !!project.tags?.some((t) => t.toLowerCase().includes(q)) ||
  project.details.some((d) => d.toLowerCase().includes(q));

function ShowExperience() {
  const { lang } = useLanguage();
  const t = useT().work;
  // Project text in the current language; search runs on what the reader sees.
  const items = useMemo(() => projectsDatabase.map((p) => localizeProject(p, lang)), [lang]);
  const list = useFilteredList({ items, matchesFilter, matchesSearch });
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const selectedProject = items.find((p) => p.id === selectedId) ?? null;
  const closeModal = useCallback(() => setSelectedId(null), []);
  const layouts = storyLayouts(list.filtered.length);

  return (
    <div className="experience-presentation-wrapper">
      {/* Masthead */}
      <header className="mag-masthead">
        <p className="mag-masthead__rule">
          <span>{t.kicker}</span>
          <span>{t.count(list.filtered.length)}</span>
        </p>
        <h2 className="mag-masthead__title">{t.title}</h2>
        <p className="mag-masthead__deck">{t.lead}</p>

        <div className="mag-masthead__tools">
          <SearchBox
            value={list.query}
            placeholder={t.search}
            busy={list.isUpdating}
            onChange={list.setQuery}
            onClear={list.clearQuery}
          />
          <FilterTabs options={FILTERS} active={list.activeFilter} onSelect={list.selectFilter} labels={t.filters} />
        </div>
      </header>

      {list.filtered.length === 0 ? (
        <EmptyState
          title={t.emptyTitle}
          message={t.emptyMessage(list.query, t.filters[list.activeFilter] ?? list.activeFilter)}
          resetLabel={t.reset}
          onReset={list.reset}
        />
      ) : (
        <div className="mag-issue projects-list">
          {list.filtered.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              layout={layouts[i]}
              onQuickView={(p) => setSelectedId(p.id)}
            />
          ))}
        </div>
      )}

      <ProjectModal project={selectedProject} onClose={closeModal} />
    </div>
  );
}

export default ShowExperience;
