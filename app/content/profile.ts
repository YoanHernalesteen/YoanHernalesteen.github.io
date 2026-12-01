import banishersImage from "~/assets/games/banishers.webp";
import dmcImage from "~/assets/games/dmc-devil-may-cry.webp";
import dragonManiaImage from "~/assets/games/dragon-mania-legends.webp";
import jusantImage from "~/assets/games/jusant.webp";
import mightyQuestImage from "~/assets/games/mighty-quest.webp";
import tellMeWhyImage from "~/assets/games/tell-me-why.webp";
import ankamaLogo from "~/assets/logos/ankama.webp";
import dontNodLogo from "~/assets/logos/dont-nod.webp";
import elliiLogo from "~/assets/logos/ellii.webp";
import gameloftLogo from "~/assets/logos/gameloft.webp";
import condorcetLogo from "~/assets/logos/haute-ecole-condorcet.webp";
import leWagonLogo from "~/assets/logos/le-wagon.webp";
import ninjaTheoryLogo from "~/assets/logos/ninja-theory.webp";
import rubikaLogo from "~/assets/logos/rubika.webp";
import ubisoftLogo from "~/assets/logos/ubisoft.webp";
import type { Localized } from "~/i18n/types";

export type CareerKind = "formation" | "poste";

export interface CareerStep {
  // Formation ou poste : étiqueté et dessiné différemment dans la frise.
  kind: CareerKind;
  startYear: number;
  period: Localized;
  title: Localized;
  details: Localized;
  // Logo de l'entreprise ou de l'école : vignette carrée de 160 px sur le
  // fond d'origine du logo (app/assets/logos/), décorative car le nom est
  // écrit à côté.
  logo?: string;
}

// Entreprises et écoles nommées sous l'introduction de l'accueil, logo à
// côté, de la plus récente à la plus ancienne, comme le parcours (un test
// le vérifie).
export const heroCompanies: readonly { name: string; logo: string }[] = [
  { name: "Ellii", logo: elliiLogo },
  { name: "Le Wagon", logo: leWagonLogo },
  { name: "Don't Nod", logo: dontNodLogo },
  { name: "Ubisoft", logo: ubisoftLogo },
  { name: "Gameloft", logo: gameloftLogo },
  { name: "Ninja Theory", logo: ninjaTheoryLogo },
];

export const career: readonly CareerStep[] = [
  {
    kind: "poste",
    startYear: 2026,
    logo: elliiLogo,
    period: { fr: "Avril – novembre 2026", en: "April – November 2026" },
    title: {
      fr: "Développeur full-stack · rôle hybride produit et tech",
      en: "Full-stack developer · hybrid product and tech role",
    },
    details: {
      fr: "Ellii · tests utilisateurs, suivi produit et développement · freelance, après un stage de 6 mois",
      en: "Ellii · user testing, product analytics and development · freelance, after a 6-month internship",
    },
  },
  {
    kind: "formation",
    startYear: 2025,
    logo: leWagonLogo,
    period: { fr: "2025", en: "2025" },
    title: { fr: "Développement web et IA", en: "Web development and AI" },
    details: { fr: "Bootcamp Le Wagon", en: "Le Wagon bootcamp" },
  },
  {
    kind: "poste",
    startYear: 2019,
    logo: dontNodLogo,
    period: { fr: "2019 – 2025", en: "2019 – 2025" },
    title: {
      fr: "Senior Game & Level Designer",
      en: "Senior Game & Level Designer",
    },
    details: {
      fr: "Don't Nod · Tell Me Why, Jusant, Banishers, The Lonesome Guild",
      en: "Don't Nod · Tell Me Why, Jusant, Banishers, The Lonesome Guild",
    },
  },
  {
    kind: "poste",
    startYear: 2016,
    logo: ubisoftLogo,
    period: { fr: "2016 – 2019", en: "2016 – 2019" },
    title: { fr: "Senior Game Designer", en: "Senior Game Designer" },
    details: {
      fr: "Ubisoft Paris Mobile · Mighty Quest",
      en: "Ubisoft Paris Mobile · Mighty Quest",
    },
  },
  {
    kind: "poste",
    startYear: 2014,
    logo: gameloftLogo,
    period: { fr: "2014 – 2016", en: "2014 – 2016" },
    title: { fr: "Game Content Manager", en: "Game Content Manager" },
    details: {
      fr: "Gameloft · 15 jeux free-to-play suivis dans plusieurs studios",
      en: "Gameloft · 15 free-to-play games overseen across several studios",
    },
  },
  {
    kind: "poste",
    startYear: 2011,
    logo: ninjaTheoryLogo,
    period: { fr: "2011 – 2014", en: "2011 – 2014" },
    title: { fr: "Designer", en: "Designer" },
    details: {
      fr: "Ninja Theory, Cambridge · DmC Devil May Cry, Fightback",
      en: "Ninja Theory, Cambridge · DmC Devil May Cry, Fightback",
    },
  },
  {
    kind: "poste",
    startYear: 2008,
    logo: ankamaLogo,
    period: { fr: "2008 – 2011", en: "2008 – 2011" },
    title: { fr: "Game & Level Designer", en: "Game & Level Designer" },
    details: {
      fr: "Ankama, AMA Studios, Birdies Road · Fighters Uncaged (Kinect, Ubisoft), Street Wrestler (EA Chillingo)",
      en: "Ankama, AMA Studios, Birdies Road · Fighters Uncaged (Kinect, Ubisoft), Street Wrestler (EA Chillingo)",
    },
  },
  {
    kind: "formation",
    startYear: 2007,
    logo: rubikaLogo,
    period: { fr: "2007 – 2009", en: "2007 – 2009" },
    title: {
      fr: "Master en game design et gestion de production",
      en: "Master's in game design and production management",
    },
    details: {
      fr: "Rubika Supinfogame, avec mention",
      en: "Rubika Supinfogame, with honours",
    },
  },
  {
    kind: "formation",
    startYear: 2004,
    logo: condorcetLogo,
    period: { fr: "2004 – 2007", en: "2004 – 2007" },
    title: {
      fr: "Bachelier en informatique de gestion",
      en: "Bachelor's in business computing",
    },
    details: {
      fr: "Haute École Provinciale de Charleroi · stage de développeur Java chez Smals",
      en: "Haute École Provinciale de Charleroi · Java developer internship at Smals",
    },
  },
];

export interface Game {
  title: Localized;
  // Année de sortie, pour le tri (pour une période, l'année de fin).
  year: number;
  meta: Localized;
  role: Localized;
  // Visuel officiel facultatif (image dans app/assets/games/).
  image?: { src: string; alt: Localized; credit: string };
  hasTrailer: boolean;
  // Affiché sur l'accueil : un jeu par type de public.
  highlighted?: boolean;
  // Public visé, affiché sur la carte.
  audience?: Localized;
  // Étude de cas liée, si elle est publiée (un test vérifie le slug).
  caseSlug?: string;
}

export const games: readonly Game[] = [
  {
    title: { fr: "Tell Me Why", en: "Tell Me Why" },
    year: 2020,
    meta: {
      fr: "Don't Nod · Microsoft · PC, Xbox One · 2020",
      en: "Don't Nod · Microsoft · PC, Xbox One · 2020",
    },
    role: {
      fr: "Senior Level Designer : 3 niveaux de la conception à la finalisation, énigmes et mécaniques de jeu (Unreal 4).",
      en: "Senior Level Designer: 3 levels from concept to final polish, puzzles and gameplay mechanics (Unreal 4).",
    },
    image: {
      src: tellMeWhyImage,
      alt: {
        fr: "Visuel officiel de Tell Me Why : Alyson et Tyler de profil, entourés de branches enneigées.",
        en: "Official artwork for Tell Me Why: Alyson and Tyler in profile, surrounded by snowy branches.",
      },
      credit: "© Don't Nod",
    },
    hasTrailer: true,
  },
  {
    title: { fr: "Jusant", en: "Jusant" },
    caseSlug: "dont-nod-jusant-accessibilite",
    year: 2023,
    meta: { fr: "Don't Nod · 2023", en: "Don't Nod · 2023" },
    role: {
      fr: "Level design de plusieurs niveaux, playtests, et mise en place de l'accessibilité : simplification des contrôles (Unreal 5).",
      en: "Level design of several levels, playtests, and accessibility work: simplified controls (Unreal 5).",
    },
    image: {
      src: jusantImage,
      alt: {
        fr: "Visuel officiel de Jusant : le personnage marche dans le désert vers une immense tour rocheuse.",
        en: "Official artwork for Jusant: the character walks through the desert towards a huge rock tower.",
      },
      credit: "© Don't Nod",
    },
    hasTrailer: true,
    highlighted: true,
    audience: { fr: "Joueurs console et PC", en: "Console and PC players" },
  },
  {
    title: {
      fr: "Banishers: Ghosts of New Eden",
      en: "Banishers: Ghosts of New Eden",
    },
    year: 2024,
    meta: { fr: "Don't Nod · 2024", en: "Don't Nod · 2024" },
    role: {
      fr: "Système de combat d'un action-RPG (Unreal 5).",
      en: "Combat system of an action RPG (Unreal 5).",
    },
    image: {
      src: banishersImage,
      alt: {
        fr: "Visuel officiel de Banishers: Ghosts of New Eden : Red, une torche à la main, et Antea, entourée d'une lueur spectrale.",
        en: "Official artwork for Banishers: Ghosts of New Eden: Red, torch in hand, and Antea, surrounded by a ghostly glow.",
      },
      credit: "© Don't Nod",
    },
    hasTrailer: true,
  },
  {
    title: {
      fr: "The Mighty Quest for Epic Loot",
      en: "The Mighty Quest for Epic Loot",
    },
    caseSlug: "ubisoft-mighty-quest",
    year: 2019,
    meta: {
      fr: "Ubisoft Paris Mobile · iOS, Android · 2019",
      en: "Ubisoft Paris Mobile · iOS, Android · 2019",
    },
    role: {
      fr: "Senior Game Designer : encadrement de 4 game designers, boucle de jeu, rétention, monétisation, événements.",
      en: "Senior Game Designer: managing 4 game designers, game loop, retention, monetisation, live events.",
    },
    image: {
      src: mightyQuestImage,
      alt: {
        fr: "Visuel officiel de The Mighty Quest for Epic Loot : un chevalier couronné brandit une épée au milieu de monstres et d'un tas d'or.",
        en: "Official artwork for The Mighty Quest for Epic Loot: a crowned knight brandishes a sword amid monsters and a pile of gold.",
      },
      credit: "© Ubisoft",
    },
    hasTrailer: true,
    highlighted: true,
    audience: { fr: "Joueurs de RPG sur mobile", en: "Mobile RPG players" },
  },
  {
    title: { fr: "DmC Devil May Cry", en: "DmC Devil May Cry" },
    year: 2013,
    meta: {
      fr: "Ninja Theory · Capcom · 2013",
      en: "Ninja Theory · Capcom · 2013",
    },
    role: {
      fr: "4 niveaux de la conception à la finalisation, démos de l'E3, participation à l'organisation des tests de focus (Unreal 3).",
      en: "4 levels from concept to final polish, E3 demos, helped organise focus tests (Unreal 3).",
    },
    image: {
      src: dmcImage,
      alt: {
        fr: "Affiche officielle de DmC Devil May Cry : Dante, un pistolet dans chaque main, devant une ville en flammes.",
        en: "Official poster for DmC Devil May Cry: Dante, a gun in each hand, in front of a burning city.",
      },
      credit: "© Capcom",
    },
    hasTrailer: true,
  },
  {
    title: { fr: "15 jeux free-to-play", en: "15 free-to-play games" },
    caseSlug: "gameloft-multi-studios",
    year: 2016,
    meta: {
      fr: "Gameloft · iOS, Android · 2014 – 2016",
      en: "Gameloft · iOS, Android · 2014 – 2016",
    },
    role: {
      fr: "Asphalt 8: Airborne, Gangstar Vegas, Dragon Mania Legends, Dungeon Hunter 5, The Amazing Spider-Man 2… Direction design suivie dans plusieurs studios.",
      en: "Asphalt 8: Airborne, Gangstar Vegas, Dragon Mania Legends, Dungeon Hunter 5, The Amazing Spider-Man 2… Design direction overseen across several studios.",
    },
    image: {
      src: dragonManiaImage,
      alt: {
        fr: "Visuel officiel de Dragon Mania Legends : 4 jeunes dragons colorés dans un paysage verdoyant.",
        en: "Official artwork for Dragon Mania Legends: 4 colourful young dragons in a lush landscape.",
      },
      credit: "© Gameloft",
    },
    hasTrailer: false,
    highlighted: true,
    audience: {
      fr: "Grand public sur mobile",
      en: "Mass-market mobile players",
    },
  },
];

// Les jeux du plus récent au plus ancien, sans modifier la liste d'origine.
export function gamesNewestFirst(list: readonly Game[]): Game[] {
  return [...list].sort((a, b) => b.year - a.year);
}
