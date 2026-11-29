import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useSyncExternalStore } from "react";

import { useI18n } from "~/i18n";
import {
  getServerThemeSnapshot,
  getThemeSnapshot,
  setTheme,
  subscribeTheme,
  toggleTheme,
} from "~/theme";

import { useRapidClickGuard } from "./useRapidClickGuard";

export function ThemeToggle() {
  const { t } = useI18n();
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const clickCounts = useRapidClickGuard();

  const onClick = () => {
    if (clickCounts()) setTheme(toggleTheme(theme));
  };

  return (
    <button
      type="button"
      aria-label={t.theme.dark}
      aria-pressed={theme === "dark"}
      title={t.theme.dark}
      onClick={onClick}
      className="inline-flex size-11 items-center justify-center rounded-[10px] border border-line-strong bg-surface text-ink"
    >
      {/* Icônes décoratives : le nom et l'état du bouton portent
          l'information. Soleil en clair, lune en sombre. Le CSS choisit
          l'icône (variante dark:) : la page prérendue ne connaît pas le
          thème du visiteur, et l'icône ne doit pas changer au chargement. */}
      <span className="dark:hidden">
        <FontAwesomeIcon icon={faSun} aria-hidden="true" className="text-lg" />
      </span>
      <span className="hidden dark:inline">
        <FontAwesomeIcon icon={faMoon} aria-hidden="true" className="text-lg" />
      </span>
    </button>
  );
}
