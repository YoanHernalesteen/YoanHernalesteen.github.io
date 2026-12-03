import { Link, useLocation } from "react-router";

import { track } from "~/analytics";
import { useI18n } from "~/i18n";
import { pathInLang } from "~/i18n/paths";
import { LANGS } from "~/i18n/types";

import { useRapidClickGuard } from "./useRapidClickGuard";

// Affiche la langue de destination et mène à la même page dans cette langue.
export function LanguageToggle() {
  const { lang, t } = useI18n();
  const { pathname } = useLocation();
  const next = LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length];
  // Le bouton reste affiché d'une page à l'autre : sans cette garde, le 2e
  // clic d'un double clic ramènerait aussitôt à la langue de départ.
  const clickCounts = useRapidClickGuard();

  return (
    <Link
      to={pathInLang(pathname, next)}
      hrefLang={next}
      onClick={(event) => {
        if (!clickCounts()) {
          event.preventDefault();
          return;
        }
        track("language_switched", { from: lang, to: next });
      }}
      className="inline-flex size-11 items-center justify-center rounded-[10px] border border-line-strong bg-surface font-mono text-sm font-semibold text-ink"
    >
      {next.toUpperCase()}
      <span className="sr-only">, {t.header.switchLanguage}</span>
    </Link>
  );
}
