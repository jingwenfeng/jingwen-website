import type { Language } from '../i18n/i18n';
import { localized, translate } from '../i18n/i18n';
import { drawingGallery } from '../content/galleries';

export function DrawingsPage({ language }: { language: Language }) {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">{translate(language, 'drawings.eyebrow')}</span>
        <h1 className="section-title">{translate(language, 'drawings.title')}</h1>
        <p className="section-intro">{translate(language, 'drawings.intro')}</p>
        <div className="gallery-grid detail-block">
          {drawingGallery.map((item) => (
            <figure className="card gallery-card" key={item.src}>
              <img src={item.src} alt={localized(language, item.title)} loading="lazy" />
              <figcaption>
                <h3>{localized(language, item.title)}</h3>
                <p className="muted">{localized(language, item.caption)}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
