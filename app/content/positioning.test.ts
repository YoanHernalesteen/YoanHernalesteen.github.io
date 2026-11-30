import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { fr } from "~/i18n/fr";
import { LANGS } from "~/i18n/types";

import { FOCUSES, positionings } from "./positioning";

describe("les CV", () => {
  it.each(FOCUSES)("le CV « %s » a un nom et une adresse en PDF", (focus) => {
    for (const lang of LANGS) {
      expect(positionings[focus].cvHref[lang]).toMatch(/^\/cv\/.+\.pdf$/);
    }
    expect(fr.header.cvByFocus[focus].trim()).not.toBe("");
  });

  it.each(FOCUSES)(
    "le CV « %s » existe dans public/, dans chaque langue",
    (focus) => {
      // /cv/x.pdf est servi depuis public/cv/x.pdf : sans le fichier, le
      // bouton de téléchargement mènerait à une page introuvable.
      for (const lang of LANGS) {
        const file = path.join("public", positionings[focus].cvHref[lang]);

        expect(existsSync(file), file).toBe(true);
      }
    },
  );

  it("propose un CV Product Manager propre à chaque langue", () => {
    const files = LANGS.map((lang) =>
      readFileSync(path.join("public", positionings.pm.cvHref[lang])),
    );

    expect(files[0].equals(files[1])).toBe(false);
  });

  it("garde l'ancienne adresse du CV produit, avec le CV à jour", () => {
    // Adresse déjà envoyée en candidature : elle doit donner le même CV.
    const current = path.join("public", positionings.pm.cvHref.fr);
    const previous = "public/cv/yoan-hernalesteen-cv-product-owner.pdf";

    expect(readFileSync(previous).equals(readFileSync(current))).toBe(true);
  });
});
