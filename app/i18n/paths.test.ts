import { describe, expect, it } from "vitest";

import { cases } from "~/content/cases";

import { casePath, pagePath } from "./paths";

describe("les adresses des pages", () => {
  it("garde les adresses françaises déjà en ligne", () => {
    expect(pagePath("fr", "home")).toBe("/");
    expect(pagePath("fr", "dev")).toBe("/dev");
    expect(pagePath("fr", "cases")).toBe("/cas");
    expect(pagePath("fr", "legal")).toBe("/mentions-legales");
    expect(casePath("fr", "media-trackr")).toBe("/cas/media-trackr");
  });

  it("donne une adresse distincte à chaque étude de cas", () => {
    const paths = cases.map((study) => casePath("fr", study.slug));

    expect(new Set(paths).size).toBe(cases.length);
  });
});
