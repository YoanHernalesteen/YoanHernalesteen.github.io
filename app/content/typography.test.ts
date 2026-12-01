import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

// Textes français du site : dictionnaire, données et études de cas.
const FRENCH_SOURCES = [
  "app/i18n/fr.ts",
  "app/content/cases.ts",
  ...readdirSync("app/content/cases/fr").map((file) =>
    path.join("app/content/cases/fr", file),
  ),
];

describe("la typographie française", () => {
  it("ne coupe jamais un pourcentage de son nombre en fin de ligne", () => {
    for (const file of FRENCH_SOURCES) {
      // Une espace ordinaire entre le nombre et « % » ; l'insécable est attendue.
      expect(readFileSync(file, "utf8"), file).not.toMatch(/\d %/);
    }
  });
});
