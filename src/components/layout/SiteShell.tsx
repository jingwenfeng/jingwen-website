
import type { PropsWithChildren } from 'react';
import type { Language } from '../../i18n/i18n';
import { translate } from '../../i18n/i18n';
import { Header } from './Header';
import { Footer } from './Footer';
export function SiteShell({ children, language, setLanguage, navigate }: PropsWithChildren<{ language: Language; setLanguage: (lang: Language) => void; navigate: (to: string) => void }>) { return <div className="site-bg"><a className="skip-link" href="#main">{translate(language, 'skip')}</a><Header language={language} setLanguage={setLanguage} navigate={navigate} /><main id="main">{children}</main><Footer language={language} /></div>; }
