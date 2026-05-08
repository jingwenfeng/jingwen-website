
import { useEffect, useState } from 'react';
import type { Language } from '../i18n/i18n';
const languages: Language[] = ['en', 'zh', 'de'];
export function usePreferredLanguage() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('jf-lang') as Language | null;
    if (saved && languages.includes(saved)) return saved;
    const browser = navigator.language.slice(0,2) as Language;
    return languages.includes(browser) ? browser : 'en';
  });
  useEffect(() => { localStorage.setItem('jf-lang', language); document.documentElement.lang = language === 'zh' ? 'zh-CN' : language; }, [language]);
  return { language, setLanguage };
}
