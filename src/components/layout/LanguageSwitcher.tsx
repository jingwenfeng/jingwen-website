
import type { Language } from '../../i18n/i18n';
const labels: Record<Language, string> = { en: 'EN', zh: '中文', de: 'DE' };
export function LanguageSwitcher({ language, setLanguage }: { language: Language; setLanguage: (lang: Language) => void }) {
  return <div className="language-switcher" aria-label="Language">{(['en','zh','de'] as Language[]).map((lang) => <button key={lang} type="button" aria-pressed={language === lang} onClick={() => setLanguage(lang)}>{labels[lang]}</button>)}</div>;
}
