import type { Language } from '../i18n/i18n';
import { translate } from '../i18n/i18n';
import { supportOptions } from '../content/galleries';

export function SupportPage({ language }: { language: Language }) {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">{translate(language, 'support.eyebrow')}</span>
        <h1 className="section-title">{translate(language, 'support.title')}</h1>
        <p className="section-intro">{translate(language, 'support.intro')}</p>
        <article className="card detail-block warning-card">
          <p>{translate(language, 'support.warning')}</p>
        </article>
        <div className="grid grid-3 detail-block">
          {supportOptions.map((option) => (
            <article className="card support-card" key={option.id}>
              <h3>{option.title}</h3>
              <img src={option.image} alt={`${option.title} QR code`} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
