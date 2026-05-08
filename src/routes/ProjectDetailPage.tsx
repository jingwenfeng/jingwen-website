import type { Language } from '../i18n/i18n';
import { localized, translate } from '../i18n/i18n';
import { projects } from '../content/projects';
import type { LocalizedList } from '../content/projects';

function localizedList(language: Language, list: LocalizedList) {
  return list[language] || list.en || [];
}

function ListBlock({ language, items }: { language: Language; items: LocalizedList }) {
  return (
    <ul>
      {localizedList(language, items).map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function ProjectDetailPage({ slug, language, navigate }: { slug: string; language: Language; navigate: (to: string) => void }) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    return (
      <section className="section">
        <div className="container">
          <h1>{translate(language, 'notfound.title')}</h1>
          <p>{translate(language, 'notfound.text')}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <a
          className="btn btn-ghost"
          href="/projects"
          onClick={(event) => {
            event.preventDefault();
            navigate('/projects');
          }}
        >
          ← {translate(language, 'button.backProjects')}
        </a>

        <div className="detail-hero detail-block">
          <img src={project.image} alt={`${localized(language, project.title)} visual`} />
          <div>
            <span className="badge">{localized(language, project.badge)}</span>
            <h1 className="section-title">{localized(language, project.title)}</h1>
            <p className="lead">{localized(language, project.summary)}</p>
            <p className="muted">{localized(language, project.role)} · {project.date}</p>
            <div className="tag-row">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>{tag}</span>
              ))}
            </div>
            {project.metrics && (
              <div className="pill-row">
                {project.metrics.map((metric) => (
                  <span className="metric-pill" key={`${metric.value}-${localized(language, metric.label)}`}>
                    <strong>{metric.value}</strong> {localized(language, metric.label)}
                  </span>
                ))}
              </div>
            )}
            {project.links.length > 0 && (
              <div className="link-panel">
                {project.links.map((link) => (
                  <a key={link.href} className="btn btn-secondary" href={link.href}>
                    {translate(language, link.labelKey)}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <article className="card detail-block">
          <h2>{translate(language, 'projects.question')}</h2>
          <p>{localized(language, project.question)}</p>
        </article>
        <article className="card detail-block">
          <h2>{translate(language, 'projects.methods')}</h2>
          <ListBlock language={language} items={project.methods} />
        </article>
        <article className="card detail-block">
          <h2>{translate(language, 'projects.results')}</h2>
          <ListBlock language={language} items={project.results} />
        </article>
        <article className="card detail-block">
          <h2>{translate(language, 'projects.contribution')}</h2>
          <p>{localized(language, project.contribution)}</p>
        </article>
        <article className="card detail-block">
          <h2>{translate(language, 'projects.limitations')}</h2>
          <ListBlock language={language} items={project.limitations} />
        </article>
      </div>
    </section>
  );
}
