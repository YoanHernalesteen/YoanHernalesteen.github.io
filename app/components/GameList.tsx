import { Link } from "react-router";

import type { Game } from "~/content/profile";
import { useI18n } from "~/i18n";
import { casePath } from "~/i18n/paths";

interface Props {
  games: readonly Game[];
}

// Grille de cartes : visuel officiel avec son copyright, titre, rôle.
export function GameList({ games }: Props) {
  const { lang, t } = useI18n();
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {games.map((game) => (
        <li
          key={game.title.fr}
          className="flex flex-col rounded-xl border border-line bg-surface p-5"
        >
          {game.image && (
            <figure className="mb-3.5">
              <img
                src={game.image.src}
                alt={game.image.alt[lang]}
                loading="lazy"
                decoding="async"
                className="aspect-video w-full rounded-lg object-cover"
              />
              <figcaption className="mt-1 text-right font-mono text-[11px] text-subtle">
                {game.image.credit}
              </figcaption>
            </figure>
          )}
          <h3 className="text-[17px] font-semibold">{game.title[lang]}</h3>
          <p className="mt-1 font-mono text-xs text-subtle">
            {game.meta[lang]}
          </p>
          {game.audience && (
            <p className="mt-2 text-sm font-semibold">{game.audience[lang]}</p>
          )}
          <p className="mt-2 text-sm leading-normal text-muted">
            {game.role[lang]}
          </p>
          {game.caseSlug && (
            <Link
              to={casePath(lang, game.caseSlug)}
              className="mt-auto pt-3 text-[15px] font-semibold underline-offset-4 hover:underline"
            >
              {t.cases.readCase}
              <span className="sr-only">{` : ${game.title[lang]}`}</span>
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
