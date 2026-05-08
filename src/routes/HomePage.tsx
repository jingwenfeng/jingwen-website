import type { ReactNode } from 'react';
import type { Language } from '../i18n/i18n';
import { localized, translate } from '../i18n/i18n';
import { creative } from '../content/creative';
import { profile } from '../content/profile';
import { updates } from '../content/updates';
import siteData from '../content/siteData.json';

const focusCards = siteData.focusCards;

function Button({
  children,
  href,
  className = 'btn btn-ghost',
  navigate,
}: {
  children: ReactNode;
  href: string;
  className?: string;
  navigate?: (to: string) => void;
}) {
  return (
    <a
      className={className}
      href={href}
      onClick={
        href.startsWith('/') && navigate
          ? (event) => {
              event.preventDefault();
              navigate(href);
            }
          : undefined
      }
    >
      {children}
    </a>
  );
}

export function HomePage({ language, navigate }: { language: Language; navigate: (to: string) => void }) {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">{translate(language, 'hero.eyebrow')}</span>
            <h1 className="h1">{translate(language, 'hero.title')}</h1>
            <p className="lead">{translate(language, 'hero.subtitle')}</p>
            <p className="muted">{translate(language, 'hero.body')}</p>
            <div className="cta-row">
              <Button href="/projects" className="btn btn-primary" navigate={navigate}>
                {translate(language, 'button.viewProjects')}
              </Button>
              <Button href={profile.links.resume} className="btn btn-secondary">
                {translate(language, 'button.downloadResume')}
              </Button>
              <Button href={profile.links.github}>{translate(language, 'button.github')}</Button>
            </div>
            <div className="pill-row" aria-label={translate(language, 'hero.skillsAria')}>
              <span className="pill skill-summary-pill">{translate(language, 'hero.skillsSummary')}</span>
            </div>
          </div>
          <div className="hero-photo-wrap">
            <div className="petal-accent" />
            <picture className="hero-photo">
              <source srcSet="/media/hero/jingwen-flowers-hero.avif" type="image/avif" />
              <source srcSet="/media/hero/jingwen-flowers-hero.webp" type="image/webp" />
              <img src="/media/hero/jingwen-flowers-hero.jpg" alt={translate(language, 'hero.imageAlt')} />
            </picture>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{translate(language, 'home.focus.eyebrow')}</span>
            <h2 className="section-title">{translate(language, 'home.focus.title')}</h2>
            <p className="section-intro">{translate(language, 'home.focus.intro')}</p>
          </div>
          <div className="grid grid-4">
            {(focusCards as any[]).map((card) => (
              <article className="card" key={localized(language, card.title)}>
                <div className="focus-icon">{card.icon}</div>
                <h3>{localized(language, card.title)}</h3>
                <p className="muted">{localized(language, card.text)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container split-feature">
          <div>
            <span className="eyebrow">{translate(language, 'home.projects.eyebrow')}</span>
            <h2 className="section-title">{translate(language, 'home.projects.title')}</h2>
            <p className="section-intro">{translate(language, 'home.projects.text')}</p>
            <div className="cta-row">
              <Button href="/projects" className="btn btn-primary" navigate={navigate}>
                {translate(language, 'button.viewProjects')}
              </Button>
            </div>
          </div>
          <div className="card project-library-card">
            <div className="mini-orbit" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
            <h3>Projects page</h3>
            <p className="muted">Current research · papers · music AI · applied ML · math archive · CS archive</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">{translate(language, 'home.metrics.title')}</h2>
          <div className="metric-strip">
            <div className="metric"><strong>386</strong><span>{translate(language, 'metric.motifs')}</span></div>
            <div className="metric"><strong>82,316</strong><span>{translate(language, 'metric.sentences')}</span></div>
            <div className="metric"><strong>97.06%</strong><span>{translate(language, 'metric.assigned')}</span></div>
            <div className="metric"><strong>ICSR + AI</strong><span>{translate(language, 'metric.icsr')}</span></div>
            <div className="metric"><strong>EN / 中文 / DE</strong><span>{translate(language, 'metric.languages')}</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">{translate(language, 'home.creative.eyebrow')}</span>
          <h2 className="section-title">{translate(language, 'home.creative.title')}</h2>
          <p className="section-intro">{translate(language, 'home.creative.text')}</p>
          <div className="grid grid-3 detail-block">
            {creative.map((item) => (
              <a
                className="card creative-card linked-card"
                href={item.href}
                key={item.id}
                onClick={(event) => {
                  event.preventDefault();
                  navigate(item.href);
                }}
              >
                <img src={item.image} alt={localized(language, item.title)} />
                <h3>{localized(language, item.title)}</h3>
                <p className="muted">{localized(language, item.caption)}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">{translate(language, 'home.updates.eyebrow')}</span>
          <h2 className="section-title">{translate(language, 'home.updates.title')}</h2>
          <div className="timeline">
            {updates.slice(0, 3).map((update: any) => (
              <article className="card timeline-item" key={update.date}>
                <div className="date-badge">{update.date}<br /><span className="tag">{localized(language, update.category)}</span></div>
                <div><h3>{localized(language, update.title)}</h3><p className="muted">{localized(language, update.text)}</p></div>
              </article>
            ))}
          </div>
          <div className="cta-row">
            <Button href="/updates" className="btn btn-secondary" navigate={navigate}>{translate(language, 'button.viewAll')}</Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card ribbon-card">
            <h2 className="section-title">{translate(language, 'home.ribbon.title')}</h2>
            <p className="lead">{translate(language, 'home.ribbon.text')}</p>
            <div className="cta-row">
              <Button href="/contact" className="btn btn-primary" navigate={navigate}>{translate(language, 'button.contact')}</Button>
              <Button href={profile.links.linkedin} className="btn btn-secondary">{translate(language, 'button.linkedin')}</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
