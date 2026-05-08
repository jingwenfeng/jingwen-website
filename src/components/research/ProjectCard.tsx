
import type { Language } from '../../i18n/i18n';
import { localized, translate } from '../../i18n/i18n';
export function ProjectCard({ project, language }: { project: any; language: Language }) { return <article className="card project-card"><img src={project.image} alt={`${localized(language, project.title)} visual`} /><div className="project-body"><span className="badge">{localized(language, project.badge)}</span><h3>{localized(language, project.title)}</h3><p className="muted">{localized(language, project.summary)}</p><div className="tag-row">{project.tags.map((tag: string) => <span className="tag" key={tag}>{tag}</span>)}</div><a className="btn btn-secondary" href={`/research/${project.slug}`}>{translate(language, 'button.details')}</a></div></article>; }
