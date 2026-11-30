import type { Localized } from "~/i18n/types";

// Les deux profils : le site met en avant le profil Product Manager (« pm »),
// le profil développeur a sa page /dev.
export const FOCUSES = ["dev-produit", "pm"] as const;
export type Focus = (typeof FOCUSES)[number];

interface Positioning {
  // CV du profil dans chaque langue (fichiers dans public/cv/).
  cvHref: Localized;
}

export const positionings: Record<Focus, Positioning> = {
  "dev-produit": {
    // Pas de version anglaise : ce CV n'est plus proposé sur le site.
    cvHref: {
      fr: "/cv/yoan-hernalesteen-cv-developpeur.pdf",
      en: "/cv/yoan-hernalesteen-cv-developpeur.pdf",
    },
  },
  pm: {
    cvHref: {
      fr: "/cv/yoan-hernalesteen-cv-product-manager.pdf",
      en: "/cv/yoan-hernalesteen-cv-product-manager-en.pdf",
    },
  },
};
