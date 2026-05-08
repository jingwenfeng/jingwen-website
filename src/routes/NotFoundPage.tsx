import type { Language } from '../i18n/i18n';
import { translate } from '../i18n/i18n';

export function NotFoundPage({ language, navigate }: { language: Language; navigate: (to: string) => void }) {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">404</span>
        <h1 className="section-title">{translate(language, 'notfound.title')}</h1>
        <p className="section-intro">{translate(language, 'notfound.text')}</p>
        <div className="cta-row">
          <a className="btn btn-primary" href="/projects" onClick={(event) => { event.preventDefault(); navigate('/projects'); }}>
            {translate(language, 'button.viewProjects')}
          </a>
          <a className="btn btn-secondary" href="/creative" onClick={(event) => { event.preventDefault(); navigate('/creative'); }}>
            {translate(language, 'nav.creative')}
          </a>
        </div>
      </div>
    </section>
  );
}
