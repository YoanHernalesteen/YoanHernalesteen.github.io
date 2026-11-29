import { LANGS, type Lang } from "./types";

export type Page = "home" | "dev" | "cases" | "legal";

// Segment d'adresse de chaque page, par langue. La langue par défaut n'a
// pas de préfixe ; les autres sont servies sous /<langue>/.
const SEGMENTS: Record<Lang, Record<Page, string>> = {
  fr: { home: "", dev: "dev", cases: "cas", legal: "mentions-legales" },
};

export function pagePath(lang: Lang, page: Page): string {
  const prefix = lang === LANGS[0] ? "" : `/${lang}`;
  // Sans barre finale, sauf pour l'accueil français : « / ».
  return `${prefix}/${SEGMENTS[lang][page]}`.replace(/\/$/, "") || "/";
}

export function casePath(lang: Lang, slug: string): string {
  return `${pagePath(lang, "cases")}/${slug}`;
}
