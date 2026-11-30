import type { MetaDescriptor } from "react-router";

import { cases } from "~/content/cases";
import { site } from "~/content/site";
import { i18nFor } from "~/i18n";
import { casePath, pagePath, pathInLang } from "~/i18n/paths";
import { LANGS, type Lang } from "~/i18n/types";

// Adresse complète d'une page. GitHub Pages sert /dev depuis dev/index.html
// et redirige /dev vers /dev/ : on écrit donc l'adresse avec la barre finale,
// celle que le visiteur voit réellement.
export function absoluteUrl(path: string): string {
  const withSlash = path.endsWith("/") ? path : `${path}/`;
  return new URL(withSlash, site.url).href;
}

// Images de l'aperçu LinkedIn, au format conseillé de 1200 × 627. Les
// dimensions annoncées évitent un aperçu réduit au premier partage.
export const ogImage = { width: 1200, height: 627 };

// Image par défaut de chaque langue (public/), avec le texte de cette langue.
export const defaultOgImages: Record<Lang, string> = {
  fr: "/og-image.png",
  en: "/og-image-en.png",
};

// Image propre à une étude de cas (public/og/), composée à partir de son
// visuel de couverture et de son titre. En JPEG : LinkedIn ne lit pas
// toujours le WebP.
export function caseOgImage(lang: Lang, slug: string): string {
  return `/og/${lang}/${slug}.jpg`;
}

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  lang: Lang;
  // Image d'aperçu propre à la page ; sinon, celle de la langue.
  image?: { path: string; alt: string };
  // Demande aux moteurs de recherche de ne pas indexer la page.
  noindex?: boolean;
}

// Balises communes à toutes les pages : titre, description, aperçu pour
// LinkedIn et les autres réseaux (Open Graph), adresse canonique.
export function pageMeta({
  title,
  description,
  path,
  lang,
  image,
  noindex = false,
}: PageMetaOptions): MetaDescriptor[] {
  const { t } = i18nFor(lang);
  const preview = image ?? { path: defaultOgImages[lang], alt: t.ogImageAlt };
  const url = absoluteUrl(path);
  return [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: site.name },
    { property: "og:locale", content: t.ogLocale },
    ...LANGS.filter((other) => other !== lang).map((other) => ({
      property: "og:locale:alternate",
      content: i18nFor(other).t.ogLocale,
    })),
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: new URL(preview.path, site.url).href },
    { property: "og:image:width", content: String(ogImage.width) },
    { property: "og:image:height", content: String(ogImage.height) },
    { property: "og:image:alt", content: preview.alt },
    { name: "twitter:card", content: "summary_large_image" },
    { tagName: "link", rel: "canonical", href: url },
    // La même page dans chaque langue ; x-default : la langue par défaut.
    ...[...LANGS, "x-default" as const].map((hrefLang) => ({
      tagName: "link",
      rel: "alternate",
      hrefLang,
      href: absoluteUrl(
        pathInLang(path, hrefLang === "x-default" ? LANGS[0] : hrefLang),
      ),
    })),
    ...(noindex ? [{ name: "robots", content: "noindex" }] : []),
  ];
}

// Fiche schema.org lue par les moteurs de recherche et les assistants IA :
// qui est Yoan et où le retrouver. React Router l'écrit dans une balise
// <script type="application/ld+json"> au prérendu.
export function personJsonLd(lang: Lang): MetaDescriptor {
  return {
    "script:ld+json": {
      "@context": "https://schema.org",
      "@type": "Person",
      name: site.name,
      url: absoluteUrl(pagePath(lang, "home")),
      jobTitle: site.jobTitle,
      sameAs: [site.linkedin, site.github],
    },
  };
}

// Pages proposées aux moteurs de recherche. Les mentions légales et le
// profil développeur n'y sont pas : le site met en avant le profil produit.
export function sitemapPaths(): string[] {
  return LANGS.flatMap((lang) => [
    pagePath(lang, "home"),
    pagePath(lang, "cases"),
    ...cases.map((study) => casePath(lang, study.slug)),
  ]);
}

export function buildSitemap(paths: readonly string[]): string {
  // Les adresses ne contiennent que des caractères sûrs (slugs en kebab-case),
  // aucun échappement XML n'est nécessaire.
  const urls = paths
    .map((path) => `  <url><loc>${absoluteUrl(path)}</loc></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

export function buildRobots(): string {
  return `User-agent: *
Allow: /

Sitemap: ${new URL("/sitemap.xml", site.url).href}
`;
}
