import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRef, useState, type KeyboardEvent } from "react";
import { Link, NavLink, useLocation } from "react-router";

import { track } from "~/analytics";
import { positionings } from "~/content/positioning";
import { site } from "~/content/site";
import { useI18n } from "~/i18n";
import { pagePath, withoutTrailingSlash } from "~/i18n/paths";

import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";

const MENU_ID = "menu-principal";

const linkClass =
  "inline-flex min-h-11 items-center text-[15px] text-ink underline-offset-[6px] hover:underline";

export function SiteHeader() {
  const { lang, t } = useI18n();
  const pathname = withoutTrailingSlash(useLocation().pathname);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const home = pagePath(lang, "home");
  const dev = pagePath(lang, "dev");
  const onDev = pathname === dev || pathname.startsWith(`${dev}/`);

  // L'accueil et /dev ont un bloc contact ; ailleurs, le lien mène à celui
  // de l'accueil.
  const contactHref =
    pathname === home || onDev ? "#contact" : `${home}#contact`;

  const close = () => setOpen(false);

  // Échap ferme le menu et rend le focus au bouton qui l'a ouvert.
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape" && open) {
      close();
      toggleRef.current?.focus();
    }
  };

  return (
    <header className="border-b border-line bg-bg">
      <div className="page flex flex-wrap items-center justify-between gap-x-4 py-3 md:py-5">
        <Link
          to={home}
          className="inline-flex min-h-11 items-center font-display text-lg font-bold"
        >
          {site.name}
        </Link>

        {/* Sous 1024 px : à droite du nom, ou à droite de la ligne suivante
            quand la place manque (ml-auto). À partir de 1024 px : après la
            navigation (order-last). */}
        <div className="ml-auto flex items-center gap-2 lg:order-last lg:ml-0">
          <LanguageToggle />
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls={MENU_ID}
            aria-label={open ? t.header.menuClose : t.header.menuOpen}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-11 items-center justify-center rounded-[10px] border border-line-strong bg-surface lg:hidden"
          >
            <FontAwesomeIcon
              icon={open ? faXmark : faBars}
              aria-hidden="true"
              className="text-lg"
            />
          </button>
        </div>

        <nav
          id={MENU_ID}
          aria-label={t.nav.label}
          onKeyDown={onKeyDown}
          className={`${open ? "flex" : "hidden"} w-full flex-col gap-1 py-3 lg:ml-auto lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-6 lg:py-0`}
        >
          <NavLink
            to={pagePath(lang, "cases")}
            onClick={close}
            className={`${linkClass} aria-[current=page]:font-semibold aria-[current=page]:underline`}
          >
            {t.nav.cases}
          </NavLink>
          <Link to={`${home}#parcours`} onClick={close} className={linkClass}>
            {t.nav.career}
          </Link>
          <a href={contactHref} onClick={close} className={linkClass}>
            {t.nav.contact}
          </a>
          <a
            href={positionings.pm.cvHref[lang]}
            onClick={() => {
              close();
              track("cv_downloaded", { place: "header", lang });
            }}
            className="inline-flex min-h-11 items-center justify-center rounded-[10px] bg-ink px-[18px] font-semibold text-bg hover:opacity-90"
          >
            {t.header.cv}
          </a>
        </nav>
      </div>
    </header>
  );
}
