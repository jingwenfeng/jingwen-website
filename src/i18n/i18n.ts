import en from './locales/en.json';
import zh from './locales/zh.json';
import de from './locales/de.json';

export type Language = 'en' | 'zh' | 'de';
export const resources = { en, zh, de } as const;

type LocalizedValue<T = string> = {
  en: T;
  zh?: T;
  de?: T;
};

export function translate(language: Language, key: string) {
  return resources[language][key as keyof typeof en] || resources.en[key as keyof typeof en] || key;
}

export function localized(language: Language, value: string): string;
export function localized<T>(language: Language, value: LocalizedValue<T>): T;
export function localized<T>(language: Language, value: LocalizedValue<T> | string): T | string {
  if (typeof value === 'string') return value;
  return value[language] || value.en;
}
