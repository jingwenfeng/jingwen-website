import type { Language } from '../i18n/i18n';
import { localized, translate } from '../i18n/i18n';

import { updates } from '../content/updates';
export function UpdatesPage({ language }: { language: Language }) { return <section className="section"><div className="container"><span className="eyebrow">{translate(language,'updates.eyebrow')}</span><h1 className="section-title">{translate(language,'updates.title')}</h1><p className="section-intro">{translate(language,'updates.intro')}</p><div className="timeline detail-block">{updates.map((u:any)=><article className="card timeline-item" key={u.date}><div className="date-badge">{u.date}<br/><span className="tag">{localized(language,u.category)}</span></div><div><h3>{localized(language,u.title)}</h3><p className="muted">{localized(language,u.text)}</p></div></article>)}</div></div></section>; }
