
import type { Language } from '../../i18n/i18n';
import { translate } from '../../i18n/i18n';
import { profile } from '../../content/profile';
export function Footer({ language }: { language: Language }) { return <footer className="footer"><div className="container footer-inner"><div><strong>Jingwen Feng</strong><p className="muted">{translate(language, 'footer.line')}</p></div><div className="footer-links"><a href={profile.links.github}>GitHub</a><a href={profile.links.linkedin}>LinkedIn</a><a href={`mailto:${profile.email}`}>{profile.email}</a><span>© {new Date().getFullYear()} {translate(language, 'footer.rights')}</span></div></div></footer>; }
