import type { Language } from '../i18n/i18n';
import { localized, translate } from '../i18n/i18n';
import { creative } from '../content/creative';
import { creativeNavigation } from '../content/navigation';

export function CreativePage({ language, navigate }: { language: Language; navigate: (to: string) => void }) {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">{translate(language, 'creative.eyebrow')}</span>
        <h1 className="section-title">{translate(language, 'creative.title')}</h1>
        <p className="section-intro">{translate(language, 'creative.intro')}</p>

        <div className="subnav-grid detail-block">
          {creativeNavigation.map((item) => (
            <a
              key={item.key}
              className="subnav-card"
              href={item.href}
              onClick={(event) => {
                event.preventDefault();
                navigate(item.href);
              }}
            >
              {translate(language, `nav.${item.key}`)}
            </a>
          ))}
        </div>

        <div className="section-heading detail-block">
          <h2 className="section-title">{translate(language, 'creative.hubTitle')}</h2>
          <p className="section-intro">{translate(language, 'creative.hubText')}</p>
        </div>
        <div className="grid grid-3">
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
              <span className="btn btn-secondary">{translate(language, 'button.visit')}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
