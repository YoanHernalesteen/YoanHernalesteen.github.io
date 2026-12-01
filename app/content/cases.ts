import jusantCover from "~/assets/cases/dont-nod-jusant-accessibilite/escalade.webp";
import elliiRefonteCover from "~/assets/cases/ellii-refonte-tests-seniors/cover.webp";
import elliiRecommandationCover from "~/assets/cases/ellii-recommandation-ateliers/cover.webp";
import jppCover from "~/assets/cases/jpp-speedrun/logo.webp";
import mediaTrackrCover from "~/assets/cases/media-trackr/cover.webp";
import rolistesCover from "~/assets/cases/the-rolistes/cover.webp";
import dragonManiaCover from "~/assets/games/dragon-mania-legends.webp";
import mightyQuestCover from "~/assets/games/mighty-quest.webp";
import type { Localized } from "~/i18n/types";

export type Track = "dev" | "produit";
export type TrackFilter = Track | "tous";

// Encadré « En bref » de la page d'un cas.
export interface CaseBrief {
  role: string;
  period: string;
  team: string;
  tools: string;
  shows: string;
}

// Les métadonnées vivent ici, typées. Le texte de chaque cas vit dans
// app/content/cases/<langue>/<slug>.mdx (un test vérifie la correspondance).
export interface CaseStudy {
  slug: string;
  title: Localized;
  summary: Localized;
  tracks: readonly Track[];
  // Texte libre : « 2026 », « 2016 – 2019 », « 2021 – aujourd'hui ».
  year: Localized;
  // Entreprise ou projet, affiché en petites capitales.
  org: string;
  // Mots-clés affichés sur la carte.
  tags: Localized<readonly string[]>;
  // Affiché sur l'accueil.
  featured: boolean;
  brief: Localized<CaseBrief>;
  // Visuel facultatif : sans lui, la carte et la page s'affichent sans image.
  // `src` vient d'un import d'image placée dans app/assets/cases/<slug>/,
  // par exemple : import mediaTrackrCover from "~/assets/cases/media-trackr/cover.webp";
  // `credit` : mention de copyright affichée sous l'image (« © Don't Nod »).
  cover?: { src: string; alt: Localized; credit?: string };
}

// Les études de cas affichées sur le site. Les brouillons sont à part, dans
// caseDrafts.ts : aucune page ne l'importe, ils ne partent donc pas en ligne.
export const cases: readonly CaseStudy[] = [
  {
    // Fusion des anciens cas « tests avec 12 seniors » et « feature de la
    // refonte » : les tests ont servi à valider la refonte.
    slug: "ellii-refonte-tests-seniors",
    title: {
      fr: "Ellii : refondre l'application et la valider avec 12 seniors",
      en: "Ellii: rebuilding the app and validating it with 12 seniors",
    },
    summary: {
      fr: "Construire une partie des pages publiques de la refonte, la valider auprès de 12 membres seniors, puis relancer les membres avec Customer.io : abandons au paiement passés de 23 % à 15 % avec la refonte et les relances, absences aux ateliers divisées par 2.",
      en: "Building part of the redesign's public pages, validating it with 12 senior members, then re-engaging members with Customer.io: checkout drop-off down from 23% to 15% with the redesign and the reminders, workshop no-shows halved.",
    },
    tracks: ["produit", "dev"],
    year: { fr: "2026", en: "2026" },
    org: "Ellii",
    tags: {
      fr: ["Tests utilisateurs", "PostHog", "Ruby on Rails"],
      en: ["User testing", "PostHog", "Ruby on Rails"],
    },
    featured: true,
    cover: {
      src: elliiRefonteCover,
      alt: {
        fr: "L'accueil du nouveau site Ellii : le slogan « Le plaisir d'être ensemble, la liberté d'être chez soi » sur une photo de yoga, et les chiffres clés.",
        en: "The home page of the new Ellii site: the tagline “The pleasure of being together, the freedom of being at home” over a yoga photo, and the key figures.",
      },
    },
    brief: {
      fr: {
        role: "Produit et développement full-stack : protocole de test, conduite des 12 tests, synthèse et recommandations, participation au plan de suivi PostHog, campagnes Customer.io, mesure de l'impact ; développement d'une partie des pages publiques (accueil, pages partenaires, FAQ, navigation)",
        period:
          "2026 · avril → novembre (refonte mise en ligne début septembre)",
        team: "CTO, développeur front",
        tools:
          "Ruby on Rails, RSpec, Hotwire (Turbo/Stimulus), ViewComponent, Tailwind, Figma, PostHog, Customer.io",
        shows:
          "Recherche utilisateur, décisions produit, développement front et back, mesure de l'impact avec PostHog, relance des membres avec Customer.io",
      },
      en: {
        role: "Product and full-stack development: test protocol, running the 12 tests, synthesis and recommendations, contribution to the PostHog tracking plan, Customer.io campaigns, impact measurement; development of part of the public pages (home, partner pages, FAQ, navigation)",
        period:
          "2026 · April → November (redesign launched in early September)",
        team: "CTO, front-end developer",
        tools:
          "Ruby on Rails, RSpec, Hotwire (Turbo/Stimulus), ViewComponent, Tailwind, Figma, PostHog, Customer.io",
        shows:
          "User research, product decisions, front-end and back-end development, impact measurement with PostHog, member re-engagement with Customer.io",
      },
    },
  },
  {
    // Ne montrer aucun nom ni classement d'animateurs : décrire la méthode.
    slug: "ellii-recommandation-ateliers",
    title: {
      fr: "Ellii : recommander les ateliers à programmer à partir des données",
      en: "Ellii: recommending which workshops to schedule from the data",
    },
    summary: {
      fr: "Prévoir, avant de publier une séance, son risque d'annulation et le nombre de participants attendus, pour aider l'équipe à construire le planning : +38 % de réservations sur les premières semaines, hors effet de la refonte.",
      en: "Predicting, before a session is published, its risk of cancellation and expected attendance, to help the team build the schedule: +38% bookings over the first weeks, excluding the effect of the redesign.",
    },
    tracks: ["produit", "dev"],
    year: { fr: "2026", en: "2026" },
    org: "Ellii",
    tags: {
      fr: ["Modèle de prévision", "Aide à la décision", "Ruby on Rails"],
      en: ["Forecasting model", "Decision support", "Ruby on Rails"],
    },
    featured: true,
    cover: {
      src: elliiRecommandationCover,
      alt: {
        fr: "L'onglet Diagnostic de l'outil : pour chaque atelier, le risque d'annulation, les inscrits et présents attendus, le rythme récent et la tendance.",
        en: "The tool's Diagnostic tab: for each workshop, the cancellation risk, expected sign-ups and attendees, recent pace and trend.",
      },
    },
    brief: {
      fr: {
        role: "Produit et développement full-stack : analyse des données, conception et validation du modèle de prévision, propositions de planning ; intégration dans l'application (back, front, tests)",
        period: "2026 · septembre → novembre",
        team: "En autonomie, avec une revue du code par l'équipe technique",
        tools:
          "Ruby on Rails, Minitest, Turbo/Stimulus, PostgreSQL, Solid Cache, PostHog, Linear",
        shows:
          "Analyse de données, décision produit, développement d'un outil interne",
      },
      en: {
        role: "Product and full-stack development: data analysis, design and validation of the forecasting model, schedule proposals; integration into the app (back end, front end, tests)",
        period: "2026 · September → November",
        team: "Independently, with code review by the tech team",
        tools:
          "Ruby on Rails, Minitest, Turbo/Stimulus, PostgreSQL, Solid Cache, PostHog, Linear",
        shows: "Data analysis, product decisions, building an internal tool",
      },
    },
  },
  {
    slug: "ubisoft-mighty-quest",
    title: {
      fr: "Ubisoft · Mighty Quest : guider les joueurs dès la première session",
      en: "Ubisoft · Mighty Quest: guiding players from the very first session",
    },
    summary: {
      fr: "Diriger le design d'un RPG mobile free-to-play pendant 2 ans, et départager 2 tutoriels en A/B test : le tutoriel guidé atteint 80 % de complétion, contre moins de 50 % pour la version libre.",
      en: "Leading the design of a free-to-play mobile RPG for 2 years, and choosing between two tutorials with an A/B test: the guided tutorial reached 80% completion, compared with under 50% for the open version.",
    },
    tracks: ["produit"],
    year: { fr: "2016 – 2019", en: "2016 – 2019" },
    org: "Ubisoft",
    tags: {
      fr: ["A/B tests", "Onboarding", "Monétisation"],
      en: ["A/B tests", "Onboarding", "Monetisation"],
    },
    featured: false,
    cover: {
      src: mightyQuestCover,
      alt: {
        fr: "Visuel officiel de The Mighty Quest for Epic Loot : un chevalier couronné brandit une épée au milieu de monstres et d'un tas d'or.",
        en: "Official artwork for The Mighty Quest for Epic Loot: a crowned knight brandishes a sword amid monsters and a pile of gold.",
      },
      credit: "© Ubisoft",
    },
    brief: {
      fr: {
        role: "Senior Game Designer, faisant fonction de lead design pendant 2 ans",
        period:
          "Septembre 2016 – avril 2019 · soft launch en janvier 2017, sortie mondiale en juillet 2019",
        team: "4 game designers encadrés (level design, monétisation, systèmes), dont un stagiaire",
        tools: "Unity, Confluence, Excel",
        shows: "Direction du design, A/B tests, onboarding, monétisation",
      },
      en: {
        role: "Senior Game Designer, acting lead designer for 2 years",
        period:
          "September 2016 – April 2019 · soft launch in January 2017, worldwide release in July 2019",
        team: "4 game designers managed (level design, monetisation, systems), including 1 intern",
        tools: "Unity, Confluence, Excel",
        shows: "Design leadership, A/B tests, onboarding, monetisation",
      },
    },
  },
  {
    slug: "gameloft-multi-studios",
    title: {
      fr: "Gameloft : superviser le design de jeux free-to-play dans plusieurs studios",
      en: "Gameloft: overseeing the design of free-to-play games across several studios",
    },
    summary: {
      fr: "Suivre le design de 15 jeux mobiles dans 6 studios, du concept aux mises à jour : Dragon Mania Legends dépasse les 100 millions de téléchargements, et un prototype que j'ai co-réalisé est devenu Iron Blade.",
      en: "Overseeing the design of 15 mobile games across 6 studios, from concept to updates: Dragon Mania Legends passed 100 million downloads, and a prototype I co-created became Iron Blade.",
    },
    tracks: ["produit"],
    year: { fr: "2014 – 2016", en: "2014 – 2016" },
    org: "Gameloft",
    tags: {
      fr: ["Pilotage multi-studios", "A/B tests", "Free-to-play"],
      en: ["Multi-studio management", "A/B tests", "Free-to-play"],
    },
    featured: true,
    cover: {
      src: dragonManiaCover,
      alt: {
        fr: "Visuel officiel de Dragon Mania Legends : 4 jeunes dragons colorés dans un paysage verdoyant.",
        en: "Official artwork for Dragon Mania Legends: 4 colourful young dragons in a lush landscape.",
      },
      credit: "© Gameloft",
    },
    brief: {
      fr: {
        role: "Game Content Manager : veille, concepts, revue mensuelle des versions, A/B tests, accompagnement de 6 studios",
        period: "2014 – 2016 · 2 ans et demi",
        team: "6 studios internationaux : Australie, Canada, Roumanie, Espagne, États-Unis, Hongrie",
        tools:
          "Confluence, PowerPoint, Excel, Unity 3D pour le prototypage, capture vidéo des sessions de jeu",
        shows:
          "Pilotage de plusieurs studios, veille et pitchs, revue de versions, game design et monétisation",
      },
      en: {
        role: "Game Content Manager: market watch, concepts, monthly build reviews, A/B tests, supporting 6 studios",
        period: "2014 – 2016 · 2 and a half years",
        team: "6 international studios: Australia, Canada, Romania, Spain, United States, Hungary",
        tools:
          "Confluence, PowerPoint, Excel, Unity 3D for prototyping, video capture of play sessions",
        shows:
          "Managing several studios, market watch and pitches, build reviews, game design and monetisation",
      },
    },
  },
  {
    // Uniquement des éléments publics : le jeu sorti, ses menus, la presse.
    slug: "dont-nod-jusant-accessibilite",
    title: {
      fr: "Don't Nod · Jusant : rendre l'escalade accessible en simplifiant les contrôles",
      en: "Don't Nod · Jusant: making climbing accessible by simplifying the controls",
    },
    summary: {
      fr: "Les contrôles d'escalade demandaient d'alterner et de maintenir les gâchettes en continu, avec un système d'endurance exigeant. Des options d'accessibilité ont ouvert le jeu aux joueurs qui ne pouvaient pas suivre ce rythme.",
      en: "The climbing controls required players to alternate and hold the triggers continuously, with a demanding stamina system. Accessibility options opened the game to players who couldn't keep up with that pace.",
    },
    tracks: ["produit"],
    year: { fr: "2023", en: "2023" },
    org: "Don't Nod",
    tags: {
      fr: ["Accessibilité", "Tests utilisateurs", "Unreal Engine 5"],
      en: ["Accessibility", "User testing", "Unreal Engine 5"],
    },
    featured: false,
    cover: {
      src: jusantCover,
      alt: {
        fr: "Jusant : le personnage grimpe sous un surplomb rocheux, encordé, au-dessus d'une mer de nuages.",
        en: "Jusant: the character climbs under a rocky overhang, roped up, above a sea of clouds.",
      },
      credit: "© Don't Nod",
    },
    brief: {
      fr: {
        role: "Game et level designer : options d'accessibilité liées aux contrôles, contrôles clavier et souris",
        period:
          "3 ans de projet, dont 6 mois sur l'accessibilité · sortie en 2023",
        team: "Une trentaine de personnes en moyenne",
        tools: "Unreal Engine 5",
        shows:
          "Accessibilité, conception à partir des difficultés des joueurs, options de jeu",
      },
      en: {
        role: "Game and level designer: control-related accessibility options, keyboard and mouse controls",
        period:
          "3-year project, including 6 months on accessibility · released in 2023",
        team: "Around thirty people on average",
        tools: "Unreal Engine 5",
        shows:
          "Accessibility, designing from players' difficulties, game options",
      },
    },
  },
  {
    slug: "jpp-speedrun",
    title: {
      fr: "JPP Speedrun : cofonder et organiser des marathons de speedrun en direct",
      en: "JPP Speedrun: co-founding and running live speedrun marathons",
    },
    summary: {
      fr: "Cofonder un événement de speedrun francophone et organiser ses 2 premiers événements en 2026 : programmation, coordination de l'équipe et supervision technique de la diffusion.",
      en: "Co-founding a French-speaking speedrun event and running its first 2 events in 2026: scheduling, team coordination and technical supervision of the broadcast.",
    },
    tracks: ["produit"],
    year: { fr: "Depuis 2026", en: "Since 2026" },
    org: "JPP Speedrun",
    tags: {
      fr: [
        "Organisation d'événements",
        "Coordination d'équipe",
        "Diffusion en direct",
      ],
      en: ["Event organisation", "Team coordination", "Live broadcasting"],
    },
    featured: false,
    cover: {
      src: jppCover,
      alt: {
        fr: "Le logo de JPP Speedrun, en lettres découpées.",
        en: "The JPP Speedrun logo, in cut-out letters.",
      },
    },
    brief: {
      fr: {
        role: "Cofondateur : processus de diffusion, formulaires de soumission, lien avec les restreams, revue des soumissions, planning",
        period: "Depuis 2026 · 2 événements en 2026",
        team: "5 cofondateurs : direction artistique, communication, Discord, modération ; tous participent à la revue des soumissions et au planning",
        tools: "Twitch, YouTube, Bluesky, Discord, CryptPad",
        shows:
          "Pilotage d'un projet à date fixe, coordination de bénévoles, décisions en direct",
      },
      en: {
        role: "Co-founder: broadcast process, submission forms, liaison with restreams, submission review, schedule",
        period: "Since 2026 · 2 events in 2026",
        team: "5 co-founders: art direction, communication, Discord, moderation; everyone takes part in reviewing submissions and building the schedule",
        tools: "Twitch, YouTube, Bluesky, Discord, CryptPad",
        shows:
          "Running a fixed-date project, coordinating volunteers, making decisions live",
      },
    },
  },
  {
    slug: "media-trackr",
    title: {
      fr: "Media Trackr : 3 API et un chatbot IA en 2 semaines, à 3",
      en: "Media Trackr: 3 APIs and an AI chatbot in 2 weeks, as a team of 3",
    },
    summary: {
      fr: "Une app Rails qui centralise films, jeux et livres, avec des recommandations par IA.",
      en: "A Rails app that brings films, games and books together, with AI recommendations.",
    },
    tracks: ["produit", "dev"],
    year: { fr: "2025", en: "2025" },
    org: "Le Wagon",
    tags: {
      fr: ["Ruby on Rails", "Conception produit", "OpenAI"],
      en: ["Ruby on Rails", "Product design", "OpenAI"],
    },
    featured: false,
    cover: {
      src: mediaTrackrCover,
      alt: {
        fr: "L'app Media Trackr : son logo et 3 œuvres suivies, le film Dune, le livre Le Seigneur des Anneaux et le jeu Zelda: Tears of the Kingdom.",
        en: "The Media Trackr app: its logo and 3 tracked works, the film Dune, the book The Lord of the Rings and the game Zelda: Tears of the Kingdom.",
      },
    },
    brief: {
      fr: {
        role: "Porteur du concept et lead technique (back-end, API et chatbot IA)",
        period: "Décembre 2025 · 2 semaines, puis évolutions en solo",
        team: "3 développeurs",
        tools:
          "Ruby on Rails, Hotwire, OMDb, IGDB, Open Library, OpenAI (ruby_llm), Heroku",
        shows: "Intégration d'API, travail d'équipe, livraison rapide",
      },
      en: {
        role: "Concept owner and tech lead (back end, APIs and AI chatbot)",
        period: "December 2025 · 2 weeks, then solo improvements",
        team: "3 developers",
        tools:
          "Ruby on Rails, Hotwire, OMDb, IGDB, Open Library, OpenAI (ruby_llm), Heroku",
        shows: "API integration, teamwork, fast delivery",
      },
    },
  },
  {
    slug: "the-rolistes",
    title: {
      fr: "The Rolistes : faire évoluer le site d'un podcast depuis 2021",
      en: "The Rolistes: evolving a podcast's website since 2021",
    },
    summary: {
      fr: "Concevoir et maintenir le site d'un podcast de plus de 60 épisodes, passé de React à Next.js en 2023.",
      en: "Designing and maintaining the website of a podcast with more than 60 episodes, moved from React to Next.js in 2023.",
    },
    tracks: ["dev"],
    year: { fr: "2021 – aujourd'hui", en: "2021 – present" },
    org: "The Rolistes",
    tags: {
      fr: ["React", "Next.js", "Maintenance"],
      en: ["React", "Next.js", "Maintenance"],
    },
    featured: false,
    cover: {
      src: rolistesCover,
      alt: {
        fr: "L'accueil du site The Rolistes : le menu, une annonce, la grande illustration du podcast en noir et blanc et les derniers épisodes.",
        en: "The home page of The Rolistes site: the menu, an announcement, the podcast's large black-and-white illustration and the latest episodes.",
      },
      credit: "Illustration © The Rolistes",
    },
    brief: {
      fr: {
        role: "Développeur pour un client : cadrage, direction artistique définie avec le client, développement, déploiement et maintenance",
        period: "Depuis 2021",
        team: "1 développeur (moi), avec la personne qui anime le podcast comme client (contenu et validation de la direction artistique)",
        tools: "React, Next.js, TypeScript, Vitest, GitHub Actions",
        shows: "Un site maintenu dans la durée, une migration technique",
      },
      en: {
        role: "Developer for a client: scoping, art direction defined with the client, development, deployment and maintenance",
        period: "Since 2021",
        team: "1 developer (me), with the podcast's host as the client (content and sign-off on the art direction)",
        tools: "React, Next.js, TypeScript, Vitest, GitHub Actions",
        shows: "A website maintained over time, a technical migration",
      },
    },
  },
];

export function getCase(slug: string): CaseStudy | undefined {
  return cases.find((c) => c.slug === slug);
}

export function filterCases(
  list: readonly CaseStudy[],
  filter: TrackFilter,
): readonly CaseStudy[] {
  if (filter === "tous") return list;
  return list.filter((c) => c.tracks.includes(filter));
}

// Les cas de la piste demandée d'abord, les autres ensuite.
// Array.prototype.sort est stable : l'ordre d'origine est conservé dans chaque groupe.
export function sortCasesForTrack(
  list: readonly CaseStudy[],
  track: Track,
): CaseStudy[] {
  const rank = (c: CaseStudy) => (c.tracks.includes(track) ? 0 : 1);
  return [...list].sort((a, b) => rank(a) - rank(b));
}

// Les cas mis en avant sur l'accueil, ceux de la piste demandée d'abord.
export function featuredCases(
  list: readonly CaseStudy[],
  track: Track,
): CaseStudy[] {
  return sortCasesForTrack(
    list.filter((c) => c.featured),
    track,
  );
}

// Le cas qui suit dans la liste, en revenant au premier après le dernier.
export function nextCase(
  list: readonly CaseStudy[],
  slug: string,
): CaseStudy | undefined {
  const index = list.findIndex((c) => c.slug === slug);
  if (index === -1 || list.length < 2) return undefined;
  return list[(index + 1) % list.length];
}
