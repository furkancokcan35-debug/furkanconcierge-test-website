import { tr } from './tr';
import { en } from './en';
import { es } from './es';

export const dictionaries = { tr, en, es } as const;
export type Locale = keyof typeof dictionaries;
export const defaultLocale: Locale = 'tr';
export const locales = Object.keys(dictionaries) as Locale[];

export function useTranslations(locale: Locale = defaultLocale) {
  return dictionaries[locale];
}

/** Localised URL of every page. Add a key here when a new page is added. */
export const routes = {
  tr: { home: '/', enquiry: '/talep', relocation: '/dubaiye-tasinma' },
  en: { home: '/en/', enquiry: '/en/enquiry', relocation: '/en/moving-to-dubai' },
  es: { home: '/es/', enquiry: '/es/solicitud', relocation: '/es/mudarse-a-dubai' },
} as const satisfies Record<Locale, Record<string, string>>;
export type Page = keyof (typeof routes)[Locale];

/** True when `pathname` is the home page of `locale` (with or without trailing slash). */
export function isHomePath(locale: Locale, pathname: string): boolean {
  const strip = (p: string) => p.replace(/\/+$/, '') || '/';
  return strip(pathname) === strip(routes[locale].home);
}

/** The page `pathname` belongs to in `locale`, e.g. '/es/solicitud' → 'enquiry'. Falls back to home. */
export function pageFor(locale: Locale, pathname: string): Page {
  const strip = (p: string) => p.replace(/\/+$/, '') || '/';
  const pages = Object.keys(routes[locale]) as Page[];
  return pages.find((p) => strip(routes[locale][p]) === strip(pathname)) ?? 'home';
}
