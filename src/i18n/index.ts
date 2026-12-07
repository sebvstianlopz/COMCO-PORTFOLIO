import en, { type Dict } from './en';
import es from './es';

export type Lang = 'en' | 'es';
export const langs: Lang[] = ['en', 'es'];
const dicts: Record<Lang, Dict> = { en, es };

export const useT = (lang: Lang): Dict => dicts[lang];

/** Path for a route in a language. `path` is the English (unprefixed) path, e.g. "/work/monarca". */
export const href = (lang: Lang, path = '/'): string => {
  const clean = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}/`;
  return lang === 'en' ? clean : clean === '/' ? '/es/' : `/es${clean}`;
};

/** Strip the language prefix from a pathname, returning the English path. */
export const basePath = (pathname: string): string => {
  const p = pathname.replace(/^\/es(?=\/|$)/, '') || '/';
  return p;
};

export const other = (lang: Lang): Lang => (lang === 'en' ? 'es' : 'en');

/** Localized text pair. */
export type L = { en: string; es: string };
export const pick = (v: L, lang: Lang) => v[lang];
