import type { Language } from '../i18n/i18n';
import { localized, translate } from '../i18n/i18n';
import { aiArtGallery } from '../content/galleries';

export function AIArtPage({ language }: { language: Language }) {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">{translate(language, 'aiart.eyebrow')}</span>
        <h1 className="section-title">{translate(language, 'aiart.title')}</h1>
        <p className="section-intro">{translate(language, 'aiart.intro')}</p>
        <div className="gallery-grid compact-gallery detail-block">
          {aiArtGallery.map((item) => (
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
