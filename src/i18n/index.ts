import { tr } from './tr';

export const dictionaries = { tr } as const;
export type Locale = keyof typeof dictionaries;
export const defaultLocale: Locale = 'tr';

export function useTranslations(locale: Locale = defaultLocale) {
  return dictionaries[locale];
}
