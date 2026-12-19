// Slug de chaque étude publiée dans les langues autres que le français,
// indexé par le slug français, qui sert d'identifiant partout ailleurs.
// Fichier sans import : react-router.config.ts le lit avant Vite pour
// prérendre les pages anglaises (un test vérifie qu'aucune étude ne manque).
export const translatedCaseSlugs: Record<string, { en: string }> = {
  "ellii-refonte-tests-seniors": { en: "ellii-redesign-senior-testing" },
  "ellii-recommandation-ateliers": { en: "ellii-workshop-recommendations" },
  "speedruns-fr": { en: "speedruns-fr" },
  "ubisoft-mighty-quest": { en: "ubisoft-mighty-quest" },
  "gameloft-multi-studios": { en: "gameloft-multi-studio" },
  "dont-nod-jusant-accessibilite": { en: "dont-nod-jusant-accessibility" },
  "jpp-speedrun": { en: "jpp-speedrun" },
  "media-trackr": { en: "media-trackr" },
  "the-rolistes": { en: "the-rolistes" },
};
