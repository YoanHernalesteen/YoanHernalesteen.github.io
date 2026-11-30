import { cases } from "~/content/cases";
import { translatedCaseSlugs } from "~/content/caseSlugs";

import { langFromPath } from "./index";
import { LANGS, type Lang } from "./types";

export const PAGES = ["home", "dev", "cases", "legal"] as const;
export type Page = (typeof PAGES)[number];

// Segment d'adresse de chaque page, par langue. La langue par défaut n'a
// pas de préfixe ; les autres sont servies sous /<langue>/.
const SEGMENTS: Record<Lang, Record<Page, string>> = {
  fr: { home: "", dev: "dev", cases: "cas", legal: "mentions-legales" },
  en: { home: "", dev: "dev", cases: "cases", legal: "legal-notice" },
};

export function pagePath(lang: Lang, page: Page): string {
  const prefix = lang === LANGS[0] ? "" : `/${lang}`;
  // Sans barre finale, sauf pour l'accueil français : « / ».
  return `${prefix}/${SEGMENTS[lang][page]}`.replace(/\/$/, "") || "/";
}

// Slug d'une étude dans l'adresse de la langue demandée.
function urlSlug(lang: Lang, slug: string): string | undefined {
  return lang === LANGS[0] ? slug : translatedCaseSlugs[slug]?.[lang];
}

export function casePath(lang: Lang, slug: string): string {
  const inUrl = urlSlug(lang, slug);
  if (!inUrl) throw new Error(`Pas de slug ${lang} pour l'étude ${slug}`);
  return `${pagePath(lang, "cases")}/${inUrl}`;
}

// L'inverse : le slug français d'une étude, d'après son adresse.
export function slugFromUrl(lang: Lang, inUrl: string): string | undefined {
  return cases.find((study) => urlSlug(lang, study.slug) === inUrl)?.slug;
}

// GitHub Pages sert /en sous l'adresse /en/ : on compare les adresses sans
// leur barre finale (sauf l'accueil français, « / »).
export function withoutTrailingSlash(pathname: string): string {
  return pathname.replace(/(.)\/$/, "$1");
}

// La même page dans une autre langue, pour le sélecteur de langue et les
// balises hreflang. Une page sans équivalent mène à l'accueil.
export function pathInLang(pathname: string, target: Lang): string {
  const path = withoutTrailingSlash(pathname);
  const lang = langFromPath(path);

  const page = PAGES.find((candidate) => pagePath(lang, candidate) === path);
  if (page) return pagePath(target, page);

  const casesPrefix = `${pagePath(lang, "cases")}/`;
  const slug = path.startsWith(casesPrefix)
    ? slugFromUrl(lang, path.slice(casesPrefix.length))
    : undefined;
  return slug ? casePath(target, slug) : pagePath(target, "home");
}
