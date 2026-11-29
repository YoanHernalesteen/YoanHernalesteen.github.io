import { data } from "react-router";

import { CaseArticle } from "~/components/CaseArticle";
import { cases, getCase, nextCase } from "~/content/cases";
import { site } from "~/content/site";
import { i18nFor, langFromPath } from "~/i18n";
import { pageMeta } from "~/seo";

import type { Route } from "./+types/case";

// Exécuté au build, une fois par cas prérendu (voir react-router.config.ts).
export function loader({ params, request }: Route.LoaderArgs) {
  const study = getCase(params.slug);
  if (!study) {
    const { t } = i18nFor(langFromPath(new URL(request.url).pathname));
    throw data(t.notFound.title, { status: 404 });
  }
  return study;
}

// loaderData vaut undefined quand le loader a levé une erreur (cas inconnu).
export function meta({
  loaderData,
  location,
}: Route.MetaArgs): Route.MetaDescriptors {
  const { lang, t } = i18nFor(langFromPath(location.pathname));
  if (!loaderData) return [{ title: `${t.notFound.title} · ${site.name}` }];

  const title = `${loaderData.title[lang]} · ${site.name}`;
  return pageMeta({
    title,
    description: loaderData.summary[lang],
    path: `/cas/${loaderData.slug}`,
    lang,
  });
}

export default function CasePage({ loaderData }: Route.ComponentProps) {
  return (
    <CaseArticle study={loaderData} next={nextCase(cases, loaderData.slug)} />
  );
}
