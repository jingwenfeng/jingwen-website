import type { Language } from '../i18n/i18n';
import { localized, translate } from '../i18n/i18n';
import { projectCategoryLabels, projectCategoryOrder, projects } from '../content/projects';
import type { Project } from '../content/projects';

function ProjectCard({ project, language, navigate }: { project: Project; language: Language; navigate: (to: string) => void }) {
  return (
    <article className="card project-card">
      <img src={project.image} alt={`${localized(language, project.title)} visual`} />
      <div className="project-body">
        <span className="badge">{localized(language, project.badge)}</span>
        <h3>{localized(language, project.title)}</h3>
        <p className="muted">{localized(language, project.summary)}</p>
        <div className="tag-row">
          {project.tags.map((tag) => (
            <span className="tag" key={tag}>{tag}</span>
          ))}
        </div>
        <a
          className="btn btn-secondary"
          href={`/projects/${project.slug}`}
          onClick={(event) => {
            event.preventDefault();
            navigate(`/projects/${project.slug}`);
          }}
        >
          {translate(language, 'button.details')}
        </a>
      </div>
    </article>
  );
}

export function ProjectsPage({ language, navigate }: { language: Language; navigate: (to: string) => void }) {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">{translate(language, 'projects.eyebrow')}</span>
        <h1 className="section-title">{translate(language, 'projects.title')}</h1>
        <p className="section-intro">{translate(language, 'projects.intro')}</p>

        {projectCategoryOrder.map((category) => {
          const categoryProjects = projects.filter((project) => project.category === category);
          if (!categoryProjects.length) return null;
          const archive = category.includes('archive');
          return (
            <section className="project-section" key={category}>
              <div className="project-section-heading">
                <h2 className="section-title">{localized(language, projectCategoryLabels[category])}</h2>
                {archive && <p className="muted archive-note">{translate(language, 'projects.archiveNote')}</p>}
              </div>
              <div className="grid grid-2">
                {categoryProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} language={language} navigate={navigate} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
