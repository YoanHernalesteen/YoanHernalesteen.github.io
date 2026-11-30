import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { cases } from "~/content/cases";
import { LANGS } from "~/i18n/types";

import {
  absoluteUrl,
  buildRobots,
  buildSitemap,
  caseOgImage,
  defaultOgImages,
  ogImage,
  pageMeta,
  sitemapPaths,
} from "./seo";

// Dans un JPEG, les dimensions sont dans le segment « début d'image »
// (marqueurs 0xC0 à 0xCF, sauf C4, C8 et CC), après la hauteur du segment.
function jpegSize(file: Buffer): { width: number; height: number } {
  let offset = 2;
  while (offset < file.length) {
    const marker = file[offset + 1];
    const length = file.readUInt16BE(offset + 2);
    const isFrame =
      marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
    if (isFrame) {
      return {
        height: file.readUInt16BE(offset + 5),
        width: file.readUInt16BE(offset + 7),
      };
    }
    offset += 2 + length;
  }
  throw new Error("dimensions introuvables dans le JPEG");
}

describe("absoluteUrl", () => {
  it("donne l'adresse complète de l'accueil", () => {
    expect(absoluteUrl("/")).toBe("https://yoanhernalesteen.com/");
  });

  it("ajoute la barre finale servie par GitHub Pages", () => {
    expect(absoluteUrl("/dev")).toBe("https://yoanhernalesteen.com/dev/");
    expect(absoluteUrl("/cas/media-trackr/")).toBe(
      "https://yoanhernalesteen.com/cas/media-trackr/",
    );
  });
});

describe("pageMeta", () => {
  const meta = pageMeta({
    title: "Titre",
    description: "Description",
    path: "/dev",
    lang: "fr",
  });

  it("donne le titre, la description et l'aperçu des réseaux sociaux", () => {
    expect(meta).toContainEqual({ title: "Titre" });
    expect(meta).toContainEqual({
      name: "description",
      content: "Description",
    });
    expect(meta).toContainEqual({ property: "og:title", content: "Titre" });
    expect(meta).toContainEqual({
      property: "og:description",
      content: "Description",
    });
  });

  it("donne l'adresse canonique et og:url", () => {
    const url = "https://yoanhernalesteen.com/dev/";

    expect(meta).toContainEqual({ property: "og:url", content: url });
    expect(meta).toContainEqual({
      tagName: "link",
      rel: "canonical",
      href: url,
    });
  });

  it("relie la page à sa version dans chaque langue (hreflang)", () => {
    const alternate = (hrefLang: string, href: string) => ({
      tagName: "link",
      rel: "alternate",
      hrefLang,
      href,
    });

    expect(meta).toContainEqual(
      alternate("fr", "https://yoanhernalesteen.com/dev/"),
    );
    expect(meta).toContainEqual(
      alternate("en", "https://yoanhernalesteen.com/en/dev/"),
    );
    // Version proposée aux visiteurs dont la langue n'est pas gérée.
    expect(meta).toContainEqual(
      alternate("x-default", "https://yoanhernalesteen.com/dev/"),
    );
  });

  it("annonce la langue de la page et les autres langues à LinkedIn", () => {
    expect(meta).toContainEqual({ property: "og:locale", content: "fr_FR" });
    expect(meta).toContainEqual({
      property: "og:locale:alternate",
      content: "en_GB",
    });
  });

  it("donne l'image d'aperçu en adresse complète, avec ses dimensions et un texte alternatif", () => {
    const image = meta.find(
      (tag) => "property" in tag && tag.property === "og:image",
    );

    expect(image).toEqual({
      property: "og:image",
      content: "https://yoanhernalesteen.com/og-image.png",
    });
    expect(meta).toContainEqual({
      property: "og:image:width",
      content: "1200",
    });
    expect(meta).toContainEqual({
      property: "og:image:height",
      content: "627",
    });
    expect(meta).toContainEqual(
      expect.objectContaining({ property: "og:image:alt" }),
    );
    expect(meta).toContainEqual({
      name: "twitter:card",
      content: "summary_large_image",
    });
  });

  it("annonce les dimensions réelles de l'image d'aperçu de chaque langue", () => {
    for (const lang of LANGS) {
      // Dans un PNG, la largeur et la hauteur sont aux octets 16 à 23.
      const png = readFileSync(path.join("public", defaultOgImages[lang]));

      expect(png.readUInt32BE(16), lang).toBe(ogImage.width);
      expect(png.readUInt32BE(20), lang).toBe(ogImage.height);
    }
  });

  it("montre l'image d'aperçu anglaise sur les pages anglaises", () => {
    const english = pageMeta({
      title: "T",
      description: "D",
      path: "/en/dev",
      lang: "en",
    });

    expect(english).toContainEqual({
      property: "og:image",
      content: "https://yoanhernalesteen.com/og-image-en.png",
    });
  });

  it("utilise l'image propre à une page quand elle en a une", () => {
    const withImage = pageMeta({
      title: "T",
      description: "D",
      path: "/cas/media-trackr",
      lang: "fr",
      image: { path: "/og/fr/media-trackr.jpg", alt: "Media Trackr" },
    });

    expect(withImage).toContainEqual({
      property: "og:image",
      content: "https://yoanhernalesteen.com/og/fr/media-trackr.jpg",
    });
    expect(withImage).toContainEqual({
      property: "og:image:alt",
      content: "Media Trackr",
    });
  });

  it("a une image d'aperçu par étude de cas et par langue, aux bonnes dimensions", () => {
    for (const lang of LANGS) {
      for (const study of cases) {
        const file = path.join("public", caseOgImage(lang, study.slug));

        expect(jpegSize(readFileSync(file)), file).toEqual({
          width: ogImage.width,
          height: ogImage.height,
        });
      }
    }
  });

  it("peut demander aux moteurs de ne pas indexer la page", () => {
    const hidden = pageMeta({
      title: "T",
      description: "D",
      path: "/mentions-legales",
      lang: "fr",
      noindex: true,
    });

    expect(hidden).toContainEqual({ name: "robots", content: "noindex" });
  });
});

describe("le sitemap", () => {
  it("ne propose pas /produit, qui redirige vers l'accueil", () => {
    expect(sitemapPaths()).not.toContain("/produit");
  });

  it("liste les pages publiques et chaque étude de cas", () => {
    const paths = sitemapPaths();

    expect(paths).toEqual(expect.arrayContaining(["/", "/cas", "/en/cases"]));
    for (const study of cases) {
      expect(paths).toContain(`/cas/${study.slug}`);
    }
  });

  it("n'inclut pas les mentions légales", () => {
    expect(sitemapPaths()).not.toContain("/mentions-legales");
  });

  it("n'inclut pas le profil développeur, dans aucune langue", () => {
    expect(sitemapPaths()).not.toContain("/dev");
    expect(sitemapPaths()).not.toContain("/en/dev");
  });

  it("produit un XML avec une adresse complète par page", () => {
    const xml = buildSitemap(["/", "/dev"]);

    expect(xml).toMatch(/^<\?xml version="1.0" encoding="UTF-8"\?>/);
    expect(xml).toContain("<loc>https://yoanhernalesteen.com/</loc>");
    expect(xml).toContain("<loc>https://yoanhernalesteen.com/dev/</loc>");
  });
});

describe("robots.txt", () => {
  it("autorise tout et indique le sitemap", () => {
    const robots = buildRobots();

    expect(robots).toContain("User-agent: *");
    expect(robots).toContain("Allow: /");
    expect(robots).toContain(
      "Sitemap: https://yoanhernalesteen.com/sitemap.xml",
    );
  });
});
