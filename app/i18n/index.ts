import { createContext, useContext } from "react";

import { en } from "./en";
import { fr } from "./fr";
import { LANGS, type Dictionary, type Lang } from "./types";

const DEFAULT_LANG: Lang = LANGS[0];

// Nom de chaque langue, écrit dans cette langue (sélecteur de langue).
export const LANG_NAMES: Record<Lang, string> = {
  fr: "Français",
  en: "English",
};

const dictionaries: Record<Lang, Dictionary> = { fr, en };

// La langue d'une page se lit dans son adresse : /en/… pour l'anglais,
// aucun préfixe pour la langue par défaut.
export function langFromPath(pathname: string): Lang {
  const prefix = pathname.split("/")[1];
  return LANGS.find((lang) => lang === prefix) ?? DEFAULT_LANG;
}

export function i18nFor(lang: Lang) {
  return { lang, t: dictionaries[lang] };
}

// Fournie par la mise en page racine d'après l'adresse. Sans fournisseur
// (composant testé seul), c'est la langue par défaut.
const LangContext = createContext<Lang>(DEFAULT_LANG);

export const LangProvider = LangContext.Provider;

export function useI18n() {
  return i18nFor(useContext(LangContext));
}
