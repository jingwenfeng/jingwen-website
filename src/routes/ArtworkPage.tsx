import type { Language } from '../i18n/i18n';
import { translate } from '../i18n/i18n';

export function ArtworkPage({ language, navigate }: { language: Language; navigate: (to: string) => void }) {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">{translate(language, 'artwork.eyebrow')}</span>
        <h1 className="section-title">{translate(language, 'artwork.title')}</h1>
        <p className="section-intro">{translate(language, 'artwork.intro')}</p>

        <div className="grid grid-2 detail-block">
          <a className="card creative-card linked-card" href="/drawings" onClick={(event) => { event.preventDefault(); navigate('/drawings'); }}>
            <img src="/media/art/drawings/6.jpg" alt="Cologne Cathedral oil painting" />
            <h3>{translate(language, 'artwork.drawingsTitle')}</h3>
            <p className="muted">{translate(language, 'drawings.intro')}</p>
            <span className="btn btn-secondary">{translate(language, 'button.viewDrawings')}</span>
          </a>
          <a className="card creative-card linked-card" href="/ai-art" onClick={(event) => { event.preventDefault(); navigate('/ai-art'); }}>
            <img src="/media/art/ai/1.png" alt="AI art preview" />
            <h3>{translate(language, 'artwork.aiTitle')}</h3>
            <p className="muted">{translate(language, 'aiart.intro')}</p>
            <span className="btn btn-secondary">{translate(language, 'button.viewAIArt')}</span>
          </a>
        </div>

        <article className="card detail-block statement-card">
          <h2>{translate(language, 'artwork.statementTitle')}</h2>
          <p className="lead">{translate(language, 'artwork.statement')}</p>
        </article>
      </div>
    </section>
  );
}
