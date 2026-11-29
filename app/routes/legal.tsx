import { site } from "~/content/site";
import { i18nFor, langFromPath, useI18n } from "~/i18n";
import { pagePath } from "~/i18n/paths";
import { pageMeta } from "~/seo";

import type { Route } from "./+types/legal";

export function meta({ location }: Route.MetaArgs): Route.MetaDescriptors {
  const { lang, t } = i18nFor(langFromPath(location.pathname));
  return pageMeta({
    title: `${t.footer.legal} · ${site.name}`,
    description: t.legal.metaDescription(site.name),
    path: pagePath(lang, "legal"),
    lang,
    noindex: true,
  });
}

export default function Legal() {
  const { t } = useI18n();
  return (
    <article className="case-body page max-w-[760px] py-16">
      <h1 className="font-display text-4xl font-bold">{t.footer.legal}</h1>
      <h2>{t.legal.publisherTitle}</h2>
      <p>
        {site.name}, {t.legal.publisher}.
        <br />
        {t.legal.contact} <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
      <h2>{t.legal.hostTitle}</h2>
      <p>{t.legal.host}</p>
      <h2>{t.legal.dataTitle}</h2>
      <p>{t.legal.data}</p>
      <p>{t.legal.youtube}</p>
    </article>
  );
}
