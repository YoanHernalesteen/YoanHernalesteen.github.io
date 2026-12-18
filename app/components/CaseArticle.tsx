import { Link } from "react-router";

import { caseBodies } from "~/content/caseBodies";
import type { CaseBrief, CaseStudy } from "~/content/cases";
import { testimonialsForCase } from "~/content/testimonials";
import { useI18n } from "~/i18n";
import { casePath, pagePath } from "~/i18n/paths";

import { TestimonialList } from "./TestimonialList";
import { TrackBadge } from "./TrackBadge";

const BRIEF_POINTS = [
  "problem",
  "action",
  "result",
] as const satisfies readonly (keyof CaseBrief)[];
const BRIEF_FACTS = [
  "period",
  "team",
  "tools",
] as const satisfies readonly (keyof CaseBrief)[];

interface Props {
  study: CaseStudy;
  next?: CaseStudy;
}

export function CaseArticle({ study, next }: Props) {
  const { lang, t } = useI18n();
  // Lecture dans une table fixe : le composant n'est pas recréé à chaque rendu.
  const Body = caseBodies[`${lang}/${study.slug}`];
  // Couleur des numéros de section : celle de la première piste du cas.
  // Passée par une variable CSS que seul le numéro utilise (voir app.css).
  const accent =
    study.tracks[0] === "produit"
      ? "[--case-accent:var(--color-produit)]"
      : "[--case-accent:var(--color-dev)]";
  const brief = study.brief[lang];
  const testimonials = testimonialsForCase(study.slug);

  return (
    <article className="page pt-12 pb-24">
      <Link
        to={pagePath(lang, "cases")}
        className="inline-flex min-h-11 items-center text-[15px] text-muted hover:text-ink"
      >
        {t.cases.back}
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        {study.tracks.map((track) => (
          <TrackBadge key={track} track={track} />
        ))}
        <span className="font-mono text-xs text-subtle uppercase">
          {study.year[lang]} · {study.org}
        </span>
      </div>
      <h1 className="mt-4 max-w-[900px] font-display text-[clamp(2.1rem,4.5vw,3.5rem)] leading-[1.08] font-bold tracking-[-0.01em]">
        {study.title[lang]}
      </h1>

      <section
        aria-labelledby="brief-title"
        className="mt-8 rounded-2xl border border-line bg-surface p-6 md:p-8"
      >
        <h2 id="brief-title" className="eyebrow">
          {t.cases.brief.title}
        </h2>
        <dl className="mt-5 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {BRIEF_POINTS.map((field) => (
            <div key={field}>
              <dt className="font-display text-lg font-bold">
                {t.cases.brief[field]}
              </dt>
              <dd className="mt-1.5 text-[17px] leading-[1.6] text-body">
                {brief[field]}
              </dd>
            </div>
          ))}
        </dl>
        <dl className="mt-6 grid gap-4 border-t border-line pt-5 text-sm leading-normal lg:grid-cols-3 lg:gap-8">
          {BRIEF_FACTS.map((field) => (
            <div key={field}>
              <dt className="text-subtle">{t.cases.brief[field]}</dt>
              <dd className="mt-0.5 text-muted">{brief[field]}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Visuel principal, s'il existe. Visible dès l'arrivée sur grand
          écran : sans lazy loading. */}
      {study.cover && (
        <figure className="mt-10">
          <img
            src={study.cover.src}
            alt={study.cover.alt[lang]}
            decoding="async"
            className="aspect-video w-full rounded-2xl border border-line object-cover"
          />
          {study.cover.credit && (
            <figcaption className="mt-2 text-sm text-subtle">
              {study.cover.credit}
            </figcaption>
          )}
        </figure>
      )}

      {Body && (
        <div
          className={`case-body case-body-numbered mx-auto mt-14 max-w-[720px] ${accent}`}
        >
          <Body />
        </div>
      )}

      {testimonials.length > 0 && (
        <section aria-labelledby="case-testimonials-title" className="mt-18">
          <h2
            id="case-testimonials-title"
            className="mb-6 font-display text-[28px] leading-tight font-bold"
          >
            {t.cases.testimonialsTitle}
          </h2>
          <TestimonialList
            items={testimonials}
            className={
              testimonials.length > 1
                ? "grid gap-6 md:grid-cols-2"
                : "grid gap-6"
            }
          />
        </section>
      )}

      {next && (
        <nav
          aria-label={t.cases.next}
          className="mt-18 flex flex-wrap justify-between gap-4 border-t border-line pt-7"
        >
          <Link
            to={pagePath(lang, "cases")}
            className="inline-flex min-h-11 items-center text-muted hover:text-ink"
          >
            {t.cases.back}
          </Link>
          <Link
            to={casePath(lang, next.slug)}
            className="group inline-flex flex-col items-end gap-1 text-right"
          >
            <span className="eyebrow text-xs">{t.cases.next}</span>
            <span className="font-display text-xl font-bold group-hover:underline">
              {next.title[lang]} →
            </span>
          </Link>
        </nav>
      )}
    </article>
  );
}
