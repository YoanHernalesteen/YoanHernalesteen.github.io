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
        role: "Conception et développement",
        period: "2026",
        team: "Seul",
        tools: "React, TypeScript, React Router, Vitest, GitHub Actions",
        shows:
          "TypeScript strict, tests, intégration et déploiement continus, accessibilité",
      },
      en: {
        role: "Design and development",
        period: "2026",
        team: "Solo",
        tools: "React, TypeScript, React Router, Vitest, GitHub Actions",
        shows:
          "Strict TypeScript, tests, continuous integration and deployment, accessibility",
      },
    },
  },
  {
    // Pas encore en ligne : couverture et captures à venir.
    slug: "speedrun-hub",
    title: {
      fr: "Speedrun Hub : réunir la scène speedrun francophone sur un seul site",
      en: "Speedrun Hub: bringing the French-speaking speedrun scene together on one site",
    },
    summary: {
      fr: "Concevoir et développer seul un annuaire des runners et des communautés de speedrun francophones, qui rassemble les lives et les événements à venir de 7 sources externes : 1 243 runners, 24 communautés et 99 événements répertoriés avant même l'ouverture.",
      en: "Designing and building, on my own, a directory of French-speaking speedrun runners and communities that brings together live streams and upcoming events from 7 external sources: 1,243 runners, 24 communities and 99 events listed before the site even opens.",
    },
    tracks: ["produit", "dev"],
    year: { fr: "Depuis 2026", en: "Since 2026" },
    org: "Speedrun Hub",
    tags: {
      fr: ["Cadrage produit", "Agrégation de données", "Rails et React"],
      en: ["Product scoping", "Data aggregation", "Rails and React"],
    },
    featured: false,
    brief: {
      fr: {
        role: "Porteur du projet, product manager et développeur full-stack : conception, maquettes, back-end, front-end, tests, sécurité",
        period: "Depuis octobre 2026 · en développement, pas encore en ligne",
        team: "Seul, avec des retours de runners et d'organisateurs de la scène francophone",
        tools:
          "Ruby on Rails 8 (API), React et TypeScript, PostgreSQL, Solid Queue, RSpec, Vitest, GitHub Actions, Figma",
        shows:
          "Cadrer un produit seul, arbitrer entre données importées et données saisies, livrer par petites étapes vérifiées",
      },
      en: {
        role: "Project owner, product manager and full-stack developer: design, mock-ups, back end, front end, tests, security",
        period: "Since October 2026 · in development, not yet live",
        team: "Solo, with feedback from runners and organisers on the French-speaking scene",
        tools:
          "Ruby on Rails 8 (API), React and TypeScript, PostgreSQL, Solid Queue, RSpec, Vitest, GitHub Actions, Figma",
        shows:
          "Scoping a product on my own, choosing between imported and user-entered data, shipping in small verified steps",
      },
    },
  },
];
