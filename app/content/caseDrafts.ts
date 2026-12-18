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
        problem:
          "Les informations sur la scène speedrun francophone sont dispersées, et un annuaire vide n'intéresse personne.",
        action:
          "J'ai cadré, dessiné et développé seul un site qui importe ses données de 7 sources externes.",
        result:
          "Un annuaire de 1 243 runners, 24 communautés et 99 événements avant même l'ouverture.",
        period: "Depuis octobre 2026 · en développement, pas encore en ligne",
        team: "Seul, avec des retours de runners et d'organisateurs de la scène francophone",
        tools:
          "Ruby on Rails 8 (API), React et TypeScript, PostgreSQL, Solid Queue, RSpec, Vitest, GitHub Actions, Figma",
      },
      en: {
        problem:
          "Information about the French-speaking speedrun scene is scattered, and nobody is interested in an empty directory.",
        action:
          "I scoped, designed and built, on my own, a site that imports its data from 7 external sources.",
        result:
          "A directory of 1,243 runners, 24 communities and 99 events before the site even opens.",
        period: "Since October 2026 · in development, not yet live",
        team: "Solo, with feedback from runners and organisers on the French-speaking scene",
        tools:
          "Ruby on Rails 8 (API), React and TypeScript, PostgreSQL, Solid Queue, RSpec, Vitest, GitHub Actions, Figma",
      },
    },
  },
];
