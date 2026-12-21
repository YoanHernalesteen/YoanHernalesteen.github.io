import jusantCover from "~/assets/cases/dont-nod-jusant-accessibilite/escalade.webp";
import elliiRefonteCover from "~/assets/cases/ellii-refonte-tests-seniors/cover.webp";
import elliiRecommandationCover from "~/assets/cases/ellii-recommandation-ateliers/cover.webp";
import jppCover from "~/assets/cases/jpp-speedrun/logo.webp";
import mediaTrackrCover from "~/assets/cases/media-trackr/cover.webp";
import speedrunsCover from "~/assets/cases/speedruns-fr/cover.webp";
import rolistesCover from "~/assets/cases/the-rolistes/cover.webp";
import dragonManiaCover from "~/assets/games/dragon-mania-legends.webp";
import mightyQuestCover from "~/assets/games/mighty-quest.webp";
import type { Localized } from "~/i18n/types";

export type Track = "dev" | "produit";
export type TrackFilter = Track | "tous";

// Résumé « En bref », sous le titre de la page d'un cas.
export interface CaseBrief {
  problem: string;
  action: string;
  result: string;
  period: string;
  team: string;
  tools: string;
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
        problem:
          "Une part importante des séances étaient annulées. Chaque annulation déçoit un senior, prive un animateur de sa séance et fait perdre du temps à l'équipe.",
        action:
          "J'ai analysé les données, conçu un modèle qui prévoit le risque d'annulation avant la publication, puis intégré l'outil dans l'application.",
        result:
          "+38 % de réservations sur les premières semaines de novembre 2026 par rapport à un an plus tôt, hors effet estimé de la refonte.",
        period: "2026 · septembre → novembre",
        team: "En autonomie, avec une revue du code par l'équipe technique",
        tools:
          "Ruby on Rails, Minitest, Turbo/Stimulus, PostgreSQL, Solid Cache, PostHog, Linear",
      },
      en: {
        problem:
          "A large share of sessions were being cancelled. Each cancellation disappoints a senior, costs an instructor their session and wastes the team's time.",
        action:
          "I analysed the data, designed a model that predicts the risk of cancellation before publication, then built the tool into the app.",
        result:
          "+38% bookings over the first weeks of November 2026 compared with a year earlier, excluding the estimated effect of the redesign.",
        period: "2026 · September → November",
        team: "Independently, with code review by the tech team",
        tools:
          "Ruby on Rails, Minitest, Turbo/Stimulus, PostgreSQL, Solid Cache, PostHog, Linear",
      },
    },
  },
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
        problem:
          "Les membres trouvaient le site terne, mais facile à utiliser. Une refonte risquait de bousculer leurs habitudes et de faire fuir les plus fidèles.",
        action:
          "J'ai développé une partie des pages publiques, testé la refonte avec 12 membres seniors et mis en place des relances automatiques.",
        result:
          "Visuels notés 4,7 sur 5, contre 3,8 avant. Abandons au paiement passés de 23 % à 15 % avec la refonte et les relances, absences aux ateliers divisées par 2.",
        period:
          "2026 · avril → novembre (refonte mise en ligne début septembre)",
        team: "CTO, développeur front",
        tools:
          "Ruby on Rails, RSpec, Hotwire (Turbo/Stimulus), ViewComponent, Tailwind, Figma, PostHog, Customer.io",
      },
      en: {
        problem:
          "Members found the site dull but easy to use. A redesign risked disrupting their habits and driving the most loyal ones away.",
        action:
          "I built part of the public pages, tested the redesign with 12 senior members and set up automated reminders.",
        result:
          "Visuals rated 4.7 out of 5, up from 3.8. Checkout drop-off down from 23% to 15% with the redesign and the reminders, workshop no-shows halved.",
        period:
          "2026 · April → November (redesign launched in early September)",
        team: "CTO, front-end developer",
        tools:
          "Ruby on Rails, RSpec, Hotwire (Turbo/Stimulus), ViewComponent, Tailwind, Figma, PostHog, Customer.io",
      },
    },
  },
  {
    slug: "speedruns-fr",
    title: {
      fr: "Speedruns.fr : réunir la scène speedrun francophone sur un seul site",
      en: "Speedruns.fr: bringing the French-speaking speedrun scene together on one site",
    },
    summary: {
      fr: "Concevoir et développer seul un annuaire des runners et des communautés de speedrun francophones, qui relie 5 sources externes : 1 222 runners, 15 communautés et 92 événements répertoriés dès l'ouverture.",
      en: "Designing and building, on my own, a directory of French-speaking speedrun runners and communities that connects 5 external sources: 1,222 runners, 15 communities and 92 events listed from day one.",
    },
    tracks: ["produit", "dev"],
    year: { fr: "Depuis 2026", en: "Since 2026" },
    org: "Speedruns.fr",
    tags: {
      fr: ["Cadrage produit", "Agrégation de données", "Rails et React"],
      en: ["Product scoping", "Data aggregation", "Rails and React"],
    },
    featured: false,
    cover: {
      src: speedrunsCover,
      alt: {
        fr: "La section « En live » de l'accueil de Speedruns.fr : un run d'Elden Ring en direct, à côté de la liste des chaînes en live.",
        en: "The “En live” section of the Speedruns.fr home page: an Elden Ring run streaming live, next to the list of live channels.",
      },
    },
    brief: {
      fr: {
        problem:
          "Les marathons, les runners et les lives francophones sont éparpillés entre Oengus, Horaro, speedrun.com, Twitch et Discord.",
        action:
          "J'ai cadré, dessiné et développé seul un annuaire qui importe ces informations et les relie entre elles.",
        result:
          "Un annuaire de 1 222 runners, 15 communautés et 92 événements dès l'ouverture.",
        period: "Depuis janvier 2026 · en ligne depuis décembre 2026",
        team: "Seul, avec des retours de runners et d'organisateurs",
        tools:
          "Ruby on Rails 8 (API), React et TypeScript, PostgreSQL, Solid Queue, RSpec, Vitest, GitHub Actions, Figma",
      },
      en: {
        problem:
          "French-speaking marathons, runners and live streams are scattered across Oengus, Horaro, speedrun.com, Twitch and Discord.",
        action:
          "I scoped, designed and built, on my own, a directory that imports this information and connects it.",
        result:
          "A directory of 1,222 runners, 15 communities and 92 events from day one.",
        period: "Since January 2026 · live since December 2026",
        team: "Solo, with feedback from runners and organisers",
        tools:
          "Ruby on Rails 8 (API), React and TypeScript, PostgreSQL, Solid Queue, RSpec, Vitest, GitHub Actions, Figma",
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
        problem:
          "Le jeu manquait de profondeur, et sa monétisation n'était pas assez efficace.",
        action:
          "Senior Game Designer, j'ai dirigé le design pendant 2 ans et encadré 4 game designers. J'ai travaillé sur les mécaniques de jeu, la monétisation et l'UX, et départagé 2 tutoriels en A/B test.",
        result:
          "Tutoriel guidé : 80 % de complétion, contre moins de 50 % pour la version libre, et près de 2 fois plus de joueurs revenus le lendemain.",
        period:
          "Septembre 2016 – avril 2019 · soft launch en janvier 2017, sortie mondiale en juillet 2019",
        team: "4 game designers encadrés (level design, monétisation, systèmes), dont un stagiaire",
        tools: "Unity, Confluence, Excel",
      },
      en: {
        problem:
          "The game lacked depth, and its monetisation wasn't effective enough.",
        action:
          "As Senior Game Designer, I led the design for 2 years and managed 4 game designers. I worked on game mechanics, monetisation and UX, and chose between two tutorials with an A/B test.",
        result:
          "Guided tutorial: 80% completion, compared with under 50% for the open version, and nearly twice as many players back the next day.",
        period:
          "September 2016 – April 2019 · soft launch in January 2017, worldwide release in July 2019",
        team: "4 game designers managed (level design, monetisation, systems), including 1 intern",
        tools: "Unity, Confluence, Excel",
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
        problem:
          "Il fallait garantir la qualité de 15 jeux développés par 6 studios, à distance, avec jusqu'à 9 h de décalage horaire.",
        action:
          "J'ai suivi ces jeux du concept aux mises à jour : veille, revue mensuelle des versions, A/B tests et prototypes.",
        result:
          "Dragon Mania Legends dépasse les 100 millions de téléchargements, et un prototype que j'ai co-réalisé est devenu Iron Blade.",
        period: "2014 – 2016 · 2 ans et demi",
        team: "6 studios internationaux : Australie, Canada, Roumanie, Espagne, États-Unis, Hongrie",
        tools:
          "Confluence, PowerPoint, Excel, Unity 3D pour le prototypage, capture vidéo des sessions de jeu",
      },
      en: {
        problem:
          "The quality of 15 games developed by 6 studios had to be guaranteed remotely, with a time difference of up to 9 hours.",
        action:
          "I followed these games from concept to updates: market watch, monthly build reviews, A/B tests and prototypes.",
        result:
          "Dragon Mania Legends passed 100 million downloads, and a prototype I co-created became Iron Blade.",
        period: "2014 – 2016 · 2 and a half years",
        team: "6 international studios: Australia, Canada, Romania, Spain, United States, Hungary",
        tools:
          "Confluence, PowerPoint, Excel, Unity 3D for prototyping, video capture of play sessions",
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
        problem:
          "Pour grimper, il fallait alterner et maintenir les gâchettes sans arrêt. Des joueurs avaient des crampes, et le jeu était impossible avec un handicap moteur.",
        action:
          "Game et level designer, j'ai coordonné programmeurs, artistes et sound designers pour créer des mécaniques et des niveaux. J'ai aussi conçu les options d'accessibilité liées aux contrôles, et les contrôles clavier et souris.",
        result:
          "Les options, ajoutées quelques semaines après la sortie, ont été bien utilisées et sont détaillées dans un guide de l'association SpecialEffect.",
        period:
          "3 ans de projet, dont 6 mois sur l'accessibilité · sortie en 2023",
        team: "Une trentaine de personnes en moyenne",
        tools: "Unreal Engine 5",
      },
      en: {
        problem:
          "Climbing meant constantly alternating and holding the triggers. Some players got cramps, and the game was impossible to play with a motor disability.",
        action:
          "As a game and level designer, I coordinated programmers, artists and sound designers to create mechanics and levels. I also designed the control-related accessibility options, and the keyboard and mouse controls.",
        result:
          "The options, added a few weeks after release, were widely used and are covered in a guide by the UK charity SpecialEffect.",
        period:
          "3-year project, including 6 months on accessibility · released in 2023",
        team: "Around thirty people on average",
        tools: "Unreal Engine 5",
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
        problem:
          "L'événement partait de zéro : ni communauté, ni identité visuelle, ni solution technique pour la diffusion.",
        action:
          "J'ai cofondé l'événement, puis mis en place la diffusion, les formulaires de soumission et le planning avec l'équipe.",
        result:
          "Plus de 70 soumissions pour le premier événement, 28 runs diffusés sur plus de 13 h et aucun problème technique critique.",
        period: "Depuis 2026 · 2 événements en 2026",
        team: "5 cofondateurs : direction artistique, communication, Discord, modération ; tous participent à la revue des soumissions et au planning",
        tools: "Twitch, YouTube, Bluesky, Discord, CryptPad",
      },
      en: {
        problem:
          "The event started from scratch: no community, no visual identity and no technical setup for the broadcast.",
        action:
          "I co-founded the event, then set up the broadcast, the submission forms and the schedule with the team.",
        result:
          "More than 70 submissions for the first event, 28 runs broadcast over more than 13 hours and no critical technical issues.",
        period: "Since 2026 · 2 events in 2026",
        team: "5 co-founders: art direction, communication, Discord, moderation; everyone takes part in reviewing submissions and building the schedule",
        tools: "Twitch, YouTube, Bluesky, Discord, CryptPad",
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
        problem:
          "Il faut une application différente pour les films, les livres et les jeux, et aucune n'aide à trouver quoi découvrir ensuite.",
        action:
          "J'ai porté le concept et dirigé la technique : back-end, connexion aux 3 API et chatbot IA.",
        result:
          "Une application livrée et présentée en 2 semaines, qui réunit les 3 types de médias et recommande la suite.",
        period: "Décembre 2025 · 2 semaines, puis évolutions en solo",
        team: "3 développeurs",
        tools:
          "Ruby on Rails, Hotwire, OMDb, IGDB, Open Library, OpenAI (ruby_llm), Heroku",
      },
      en: {
        problem:
          "You need one app for films, another for books and another for games, and none of them helps you find what to discover next.",
        action:
          "I owned the concept and led the technical side: back end, integration of the 3 APIs and AI chatbot.",
        result:
          "An app delivered and presented in 2 weeks, which brings the 3 types of media together and recommends what's next.",
        period: "December 2025 · 2 weeks, then solo improvements",
        team: "3 developers",
        tools:
          "Ruby on Rails, Hotwire, OMDb, IGDB, Open Library, OpenAI (ruby_llm), Heroku",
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
        problem:
          "Le client voulait un site à l'image de son podcast, où retrouver facilement les épisodes, sans changer sa façon de publier.",
        action:
          "J'ai cadré, conçu et développé le site, puis je l'ai migré vers Next.js en 2023. Je le maintiens toujours.",
        result:
          "Cinq ans de maintenance continue, plus de 60 épisodes publiés et 0 € d'hébergement.",
        period: "Depuis 2021",
        team: "1 développeur (moi), avec la personne qui anime le podcast comme client (contenu et validation de la direction artistique)",
        tools: "React, Next.js, TypeScript, Vitest, GitHub Actions",
      },
      en: {
        problem:
          "The client wanted a website that reflected their podcast, where episodes are easy to find, without changing the way they publish.",
        action:
          "I scoped, designed and built the site, then moved it to Next.js in 2023. I still maintain it.",
        result:
          "Five years of continuous maintenance, more than 60 episodes published and €0 in hosting costs.",
        period: "Since 2021",
        team: "1 developer (me), with the podcast's host as the client (content and sign-off on the art direction)",
        tools: "React, Next.js, TypeScript, Vitest, GitHub Actions",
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
