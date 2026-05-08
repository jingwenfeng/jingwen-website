import type { Language } from '../i18n/i18n';
import { localized, translate } from '../i18n/i18n';
import { musicPerformances } from '../content/galleries';

export function MusicPage({ language }: { language: Language }) {
  const featured = musicPerformances.slice(0, 2);
  const more = musicPerformances.slice(2);
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">{translate(language, 'music.eyebrow')}</span>
        <h1 className="section-title">{translate(language, 'music.title')}</h1>
        <p className="section-intro">{translate(language, 'music.intro')}</p>
        <p className="muted detail-block">{translate(language, 'music.note')}</p>

        <h2 className="section-title detail-block">{translate(language, 'music.featured')}</h2>
        <div className="grid grid-2">
          {featured.map((item) => (
            <article className="card video-card" key={item.src}>
              <video src={item.src} controls preload="metadata" playsInline />
              <h3>{localized(language, item.title)}</h3>
              <p className="muted">{localized(language, item.caption)}</p>
            </article>
          ))}
        </div>

        <h2 className="section-title detail-block">{translate(language, 'music.more')}</h2>
        <div className="grid grid-2">
          {more.map((item) => (
            <article className="card video-card" key={item.src}>
              <video src={item.src} controls preload="metadata" playsInline />
              <h3>{localized(language, item.title)}</h3>
              <p className="muted">{localized(language, item.caption)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
