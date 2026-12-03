import { track } from "~/analytics";
import { positionings, type Focus } from "~/content/positioning";
import { site } from "~/content/site";
import { useI18n } from "~/i18n";

import { SocialLink } from "./SocialLink";

interface Props {
  title: string;
  lede?: string;
  // CV proposés, dans l'ordre d'affichage.
  cvs: readonly Focus[];
}

// Bandeau sombre de fin de page. Cible des liens « Contact » (#contact).
export function ContactSection({ title, lede, cvs }: Props) {
  const { lang, t } = useI18n();
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-4 bg-night text-night-ink"
    >
      <div className="page flex flex-wrap justify-between gap-12 py-16 md:py-24">
        <div className="min-w-0 flex-[1_1_480px]">
          <h2
            id="contact-title"
            className="font-display text-3xl leading-tight font-bold md:text-[44px]"
          >
            {title}
          </h2>
          {lede && (
            <p className="mt-5 text-lg leading-[1.6] text-night-muted">
              {lede}
            </p>
          )}
          <p className={`${lede ? "mt-2" : "mt-5"} text-lg font-semibold`}>
            {t.contact.availability}
          </p>
        </div>
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-3">
          {cvs.map((focus) => (
            <a
              key={focus}
              href={positionings[focus].cvHref[lang]}
              onClick={() => track("cv_downloaded", { place: "contact", lang })}
              className="flex min-h-13 items-center justify-between rounded-[10px] bg-night-ink px-5 font-semibold text-night hover:opacity-90"
            >
              {t.header.cvByFocus[focus]}
              <span className="font-mono text-xs opacity-70">
                {t.contact.pdf}
              </span>
            </a>
          ))}
          <div className="mt-3 flex flex-wrap gap-6 text-[15px]">
            <SocialLink href={site.linkedin} className="underline">
              LinkedIn
            </SocialLink>
            <SocialLink href={site.github} className="underline">
              GitHub
            </SocialLink>
            <a href={`mailto:${site.email}`} className="underline">
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
