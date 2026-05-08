import type { Language } from '../i18n/i18n';
import { localized, translate } from '../i18n/i18n';
import { puppyImages } from '../content/galleries';

export function PersonalPage({ language }: { language: Language }) {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">{translate(language, 'personal.eyebrow')}</span>
        <h1 className="section-title">{translate(language, 'personal.title')}</h1>
        <p className="section-intro">{translate(language, 'personal.intro')}</p>

        <div className="grid grid-2 detail-block">
          <article className="card">
            <h2>{translate(language, 'personal.pathTitle')}</h2>
            <p className="lead">{translate(language, 'personal.pathText')}</p>
          </article>
          <article className="card">
            <h2>{translate(language, 'personal.owenTitle')}</h2>
            <p>{translate(language, 'personal.owenIntro')}</p>
          </article>
        </div>

        <div className="personal-gallery detail-block">
          {puppyImages.slice(0, 5).map((item) => (
            <img key={item.src} src={item.src} alt={localized(language, item.alt)} loading="lazy" />
          ))}
        </div>

        <article className="card detail-block personal-story">
          <h2>{translate(language, 'personal.chapter1')}</h2>
          <p>{translate(language, 'personal.chapter1Text')}</p>
          <h2>{translate(language, 'personal.chapter2')}</h2>
          <p>{translate(language, 'personal.chapter2Text')}</p>
        </article>
      </div>
    </section>
  );
}
