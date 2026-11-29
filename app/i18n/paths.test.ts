import { describe, expect, it } from "vitest";

import { cases } from "~/content/cases";
import routes from "~/routes";

import { langFromPath } from "./index";
import { casePath, PAGES, pagePath, pathInLang, slugFromUrl } from "./paths";
import { LANGS } from "./types";

describe("les adresses des pages", () => {
  it("garde les adresses françaises déjà en ligne", () => {
    expect(pagePath("fr", "home")).toBe("/");
    expect(pagePath("fr", "dev")).toBe("/dev");
    expect(pagePath("fr", "cases")).toBe("/cas");
    expect(pagePath("fr", "legal")).toBe("/mentions-legales");
    expect(casePath("fr", "media-trackr")).toBe("/cas/media-trackr");
  });

  it("sert les pages anglaises sous /en", () => {
    expect(pagePath("en", "home")).toBe("/en");
    expect(pagePath("en", "dev")).toBe("/en/dev");
    expect(pagePath("en", "cases")).toBe("/en/cases");
    expect(pagePath("en", "legal")).toBe("/en/legal-notice");
  });

  it("donne à chaque étude une adresse distincte dans chaque langue", () => {
    for (const lang of LANGS) {
      const paths = cases.map((study) => casePath(lang, study.slug));

      expect(new Set(paths).size, lang).toBe(cases.length);
    }
  });

  it("retrouve l'étude à partir de son adresse, dans chaque langue", () => {
    for (const lang of LANGS) {
      for (const study of cases) {
        const urlSlug = casePath(lang, study.slug).split("/").pop() ?? "";

        expect(slugFromUrl(lang, urlSlug), lang).toBe(study.slug);
      }
    }
  });

  it("correspondent à des routes déclarées, dans chaque langue", () => {
    const declared = routes.map((route) => `/${route.path ?? ""}`);

    for (const lang of LANGS) {
      for (const page of PAGES) {
        expect(declared).toContain(pagePath(lang, page));
      }
      expect(declared).toContain(`${pagePath(lang, "cases")}/:slug`);
    }
  });

  it("ne reconnaît pas une adresse française sous /en", () => {
    expect(slugFromUrl("en", "ellii-refonte-tests-seniors")).toBeUndefined();
  });
});

describe("la langue d'une page", () => {
  it("se lit dans le premier segment de l'adresse", () => {
    expect(langFromPath("/")).toBe("fr");
    expect(langFromPath("/cas/media-trackr")).toBe("fr");
    expect(langFromPath("/en")).toBe("en");
    expect(langFromPath("/en/cases")).toBe("en");
  });

  it("ne confond pas un mot qui commence par en avec le préfixe", () => {
    expect(langFromPath("/entreprise")).toBe("fr");
  });
});

describe("la même page dans une autre langue", () => {
  it("relie chaque page à son équivalent", () => {
    for (const page of PAGES) {
      expect(pathInLang(pagePath("fr", page), "en")).toBe(pagePath("en", page));
      expect(pathInLang(pagePath("en", page), "fr")).toBe(pagePath("fr", page));
    }
  });

  it("relie chaque étude de cas à sa traduction, malgré des slugs différents", () => {
    for (const study of cases) {
      expect(pathInLang(casePath("fr", study.slug), "en")).toBe(
        casePath("en", study.slug),
      );
      expect(pathInLang(casePath("en", study.slug), "fr")).toBe(
        casePath("fr", study.slug),
      );
    }
  });

  it("accepte la barre finale que GitHub Pages ajoute aux adresses", () => {
    expect(pathInLang("/dev/", "en")).toBe("/en/dev");
    expect(pathInLang("/en/", "fr")).toBe("/");
  });

  it("renvoie vers l'accueil quand la page n'a pas d'équivalent", () => {
    expect(pathInLang("/produit", "en")).toBe("/en");
    expect(pathInLang("/cas/inconnu", "en")).toBe("/en");
  });
});
