import type { CaseStudy } from "./cases";

// Études de cas en cours d'écriture, masquées du site.
// Ce fichier n'est importé par aucune page, seulement par les tests : rien
// de ce qu'il contient ne part en ligne. Le texte de chaque brouillon est
// dans app/content/cases/brouillons/<slug>.mdx, et sa version anglaise, quand
// elle existe, dans brouillons/en/<slug>.mdx.
//
// Pour publier un brouillon : déplacer sa fiche dans `cases` (cases.ts), ses
// fichiers MDX vers fr/ et en/, lui donner un slug anglais (caseSlugs.ts) et
// ses images d'aperçu (public/og/). Les tests vérifient chaque étape.
export const draftCases: readonly CaseStudy[] = [
  {
    slug: "ce-portfolio",
    title: {
      fr: "Ce portfolio : un site React typé, testé et accessible",
      en: "This portfolio: a typed, tested and accessible React site",
    },
    summary: {
      fr: "Composants en TypeScript, tests, intégration et déploiement continus, accessibilité.",
      en: "TypeScript components, tests, continuous integration and deployment, accessibility.",
    },
    tracks: ["dev"],
    year: { fr: "2026", en: "2026" },
    org: "Projet personnel",
    tags: {
      fr: ["TypeScript", "Vitest", "GitHub Actions"],
      en: ["TypeScript", "Vitest", "GitHub Actions"],
    },
    featured: false,
    brief: {
      fr: {
        problem:
          "Présenter mon travail sur un site rapide et accessible, facile à faire évoluer.",
        action:
          "J'ai conçu et développé le site en TypeScript strict, avec des tests et un déploiement continu.",
        result:
          "Un site en ligne, testé et vérifié automatiquement à chaque modification.",
        period: "2026",
        team: "Seul",
        tools: "React, TypeScript, React Router, Vitest, GitHub Actions",
      },
      en: {
        problem:
          "Presenting my work on a fast, accessible site that is easy to develop further.",
        action:
          "I designed and built the site in strict TypeScript, with tests and continuous deployment.",
        result:
          "A live site, automatically tested and checked with every change.",
        period: "2026",
        team: "Solo",
        tools: "React, TypeScript, React Router, Vitest, GitHub Actions",
      },
    },
  },
];
