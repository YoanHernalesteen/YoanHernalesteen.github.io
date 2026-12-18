import type { Dictionary } from "./types";

// Anglais britannique.
export const en = {
  skipToContent: "Skip to content",
  ogImageAlt: "Yoan Hernalesteen, Product Manager with a technical background",
  ogLocale: "en_GB",
  nav: {
    label: "Main navigation",
    cases: "Case studies",
    career: "Career",
    contact: "Contact",
  },
  header: {
    cv: "Download my CV",
    cvByFocus: {
      "dev-produit": "Developer CV",
      pm: "Download my CV",
    },
    switchLanguage: "view this page in French",
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },
  theme: {
    dark: "Dark theme",
  },
  footer: {
    legal: "Legal notice",
    builtWith: "Built with React + TypeScript",
    sourceCode: "source code",
  },
  legal: {
    metaDescription: (name) => `Legal notice for ${name}'s website.`,
    publisherTitle: "Publisher",
    publisher: "private individual",
    contact: "Contact:",
    hostTitle: "Host",
    host: "GitHub, Inc. (GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States.",
    dataTitle: "Personal data",
    data: "This site sets no cookies and stores nothing in your browser. It measures its audience with PostHog, hosted in the European Union: page views, CV downloads and language changes. Visits are counted anonymously, without keeping your IP address.",
    youtube:
      "YouTube videos only load when you click on them. YouTube may then set cookies, under its own privacy policy.",
  },
  home: {
    metaTitle: "Product Manager with a technical background",
    metaDescription:
      "Product Manager with a technical background. 16 years designing games at Ubisoft, Don't Nod and Gameloft, then a platform for seniors at Ellii.",
    eyebrow: "Product Manager with a technical background",
    photoAlt: "Portrait of Yoan Hernalesteen",
    companiesLabel: "Companies and schools in my career",
    casesEyebrow: "Case studies",
    casesTitle: "What I've designed and shipped",
    allCases: "All case studies →",
    testimonialsLabel: "Recommendations",
    testimonialsTitle: "People I've worked with",
    allTestimonials: "All my recommendations on LinkedIn →",
    careerTitle: "From game design to product",
    careerLede:
      "The common thread: designing for users, driving features, working in Scrum.",
    careerKinds: {
      formation: "Education",
      poste: "Role",
    },
    speedrunEyebrow: "Speedrun",
    speedrunTitle: "Running live events",
    speedrunLede:
      "Outside work, I run speedrun marathons: a fixed date, a team of volunteers, a schedule to build and a tech setup that has to hold up live.",
    since: (year) => `since ${year}`,
    speedrunCase: "Read the case study →",
    contactTitle: "Get in touch about a role or a contract",
    contactLede:
      "Based in Issy-les-Moulineaux, near Paris. Open to roles in the Paris region, Lille, Belgium or remote.",
  },
  dev: {
    metaTitle: "Developer profile",
    eyebrow: "On the code side",
    title: "I code in Ruby on Rails, with 16 years of product culture.",
    lede: "At Ellii, from April to November 2026, I built front-end and back-end features for the full redesign of an online workshop platform for seniors, tested with RSpec. I've been using React and Next.js on personal projects since 2021, and I'm learning TypeScript with this site.",
    cvCta: "Download my CV",
    githubCta: "See my GitHub",
    stackEyebrow: "My stack",
    stack: [
      {
        title: "Back end",
        text: "Ruby on Rails · RSpec · Sidekiq · PostgreSQL · REST APIs · Webhooks",
      },
      {
        title: "Front end",
        text: "Stimulus · React · Next.js · JavaScript · TypeScript (learning)",
      },
      {
        title: "Tools",
        text: "Git and GitHub · PostHog · Customer.io · Claude Code",
      },
    ],
    strengthsEyebrow: "What I bring to a team",
    strengths: [
      {
        title: "I start from the user",
        text: "16 years designing player journeys, the control accessibility of Jusant, and user testing with 12 seniors at Ellii.",
      },
      {
        title: "I understand specs",
        text: "I wrote them for years: I clarify the need before coding, and I speak the same language as the Product Manager.",
      },
      {
        title: "I ship as a team",
        text: "Years of Scrum in game studios, and Media Trackr shipped by a team of 3 in 2 weeks.",
      },
    ],
    casesEyebrow: "Case studies · Development",
    casesTitle: "Code in production",
    contactTitle: "Get in touch about a Ruby on Rails role or contract",
  },
  produit: {
    title: "A Product Manager who understands code.",
    lede: "16 years designing products for very different audiences: mobile players at Gameloft and Ubisoft, console and PC players at Don't Nod, then seniors at Ellii. I write specs, prioritise with the team, test with users and track KPIs. At Ubisoft, I managed 4 game designers; at Ellii, I held a hybrid product and tech role, all the way to writing Ruby on Rails code.",
    cvCta: "Download my CV",
    casesCta: "See the product case studies",
    methodEyebrow: "My method",
    methodTitle: "Understand, prioritise, ship, measure",
    method: [
      {
        title: "Understand",
        text: "Personas, user testing and playtests, gathering needs, reading usage data. At Ellii, 12 seniors tested: the visual design score rose from 3.8 to 4.7 out of 5.",
      },
      {
        title: "Prioritise",
        text: "Backlog, user stories, acceptance criteria, trade-offs with the team. At Gameloft, on Dragon Mania Legends, with a small budget, we bet on players' attachment to their dragons rather than on combat or building: 100M+ downloads.",
      },
      {
        title: "Ship",
        text: "Scrum in every role, clear specs for developers, acceptance testing and sign-off. 25 games shipped, including 15 free-to-play games overseen across 6 international studios at Gameloft.",
      },
      {
        title: "Measure",
        text: "Event tracking plan in PostHog, metrics, iterations. At Ubisoft, an A/B test decided between two tutorials: 80% completion for the guided version, compared with under 50%.",
      },
    ],
  },
  gameloft: {
    roles: {
      both: "Creation and updates",
      updates: "Updates",
      creation: "Creation",
    },
    googlePlay: "Google Play",
    appStore: "App Store",
    downloads: (range) => `${range} downloads`,
    ratingLabel: (rating) => `${rating} out of 5`,
    paid: "Paid game",
  },
  games: {
    eyebrow: "Shipped games · 2008 – 2025",
    title: "25 games, from spec to release",
    lede: "7 console and PC games, 18 mobile games, at Don't Nod, Ubisoft, Gameloft, Ninja Theory, AMA Studios, Birdies Road and Ankama. A selection:",
    allCredits: "All my credits on MobyGames →",
    highlightTitle: "3 games, 3 audiences",
    allGames: "See all games →",
  },
  testimonial: {
    readFull: "Read the full recommendation",
    hideFull: "Hide the full recommendation",
    translatedFrom: {
      fr: "Translated from French",
      en: "Translated from English",
    },
    quotes: { open: "“", close: "”" },
  },
  contact: {
    availability: "Available immediately.",
    pdf: "PDF",
  },
  video: {
    play: (title) => `Play the video: ${title}`,
  },
  cases: {
    metaTitle: "Case studies",
    eyebrow: "Case studies",
    title: "Problems, decisions, results",
    intro:
      "For each project: the context, my role, what I chose to set aside and what changed. Filter by area: product or development.",
    listTitle: "All case studies",
    filterLabel: "Filter the case studies",
    filters: {
      tous: "All",
      dev: "Development",
      produit: "Product",
    },
    resultCount: (count) =>
      count === 1 ? `${count} case study` : `${count} case studies`,
    readCase: "Read the case study →",
    testimonialsTitle: "Recommendations",
    back: "← All case studies",
    next: "Next case study",
    brief: {
      title: "At a glance",
      problem: "The problem",
      action: "What I did",
      result: "The result",
      period: "Period",
      team: "Team",
      tools: "Tools",
    },
  },
  tracks: {
    tous: "All",
    dev: "Dev",
    produit: "Product",
  },
  notFound: {
    title: "Page not found",
    text: "This page doesn't exist or has moved.",
    back: "Back to the home page",
  },
  error: {
    title: "Something went wrong",
    text: "Please try again in a moment.",
  },
} satisfies Dictionary;
