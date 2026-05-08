import { useState } from 'react';
import type { Language } from '../../i18n/i18n';
import { translate } from '../../i18n/i18n';
import { navigation } from '../../content/navigation';
import { profile } from '../../content/profile';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Header({
  language,
  setLanguage,
  navigate,
}: {
  language: Language;
  setLanguage: (lang: Language) => void;
  navigate: (to: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const go = (href: string) => {
    navigate(href);
    setOpen(false);
  };

  return (
    <header className="header">
      <div className="container header-inner">
        <a
          className="brand"
          href="/"
          onClick={(event) => {
            event.preventDefault();
            go('/');
          }}
        >
          <span className="brand-mark">✿</span>
          <span>Jingwen Feng</span>
        </a>

        <nav className="nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={(event) => {
                event.preventDefault();
                go(item.href);
              }}
            >
              {translate(language, `nav.${item.key}`)}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <LanguageSwitcher language={language} setLanguage={setLanguage} />
          <a className="btn btn-primary" href={profile.links.resume}>
            {translate(language, 'nav.resume')}
          </a>
          <button
            className="mobile-menu-button"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? translate(language, 'nav.close') : translate(language, 'nav.menu')}
          </button>
        </div>
      </div>

      <div id="mobile-navigation" className={`mobile-panel ${open ? 'open' : ''}`}>
        <nav aria-label="Mobile navigation">
          {navigation.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={(event) => {
                event.preventDefault();
                go(item.href);
              }}
            >
              {translate(language, `nav.${item.key}`)}
            </a>
          ))}
          <a href={profile.links.resume}>{translate(language, 'nav.resume')}</a>
        </nav>
      </div>
    </header>
  );
}
