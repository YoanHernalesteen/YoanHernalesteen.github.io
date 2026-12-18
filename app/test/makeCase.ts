import type { CaseStudy } from "~/content/cases";

// Fabrique un cas de test : seuls les champs utiles au test sont précisés.
// Partial<CaseStudy> = le même type, avec tous les champs optionnels.
export function makeCase(overrides: Partial<CaseStudy>): CaseStudy {
  return {
    slug: "cas",
    title: { fr: "Titre", en: "Titre" },
    summary: { fr: "Résumé", en: "Résumé" },
    tracks: ["dev"],
    year: { fr: "2026", en: "2026" },
    org: "Org",
    tags: { fr: ["Tag"], en: ["Tag"] },
    featured: false,
    brief: {
      fr: {
        problem: "Problème",
        action: "Action",
        result: "Résultat",
        period: "2026",
        team: "3",
        tools: "Rails",
      },
      en: {
        problem: "Problème",
        action: "Action",
        result: "Résultat",
        period: "2026",
        team: "3",
        tools: "Rails",
      },
    },
    ...overrides,
  };
}
