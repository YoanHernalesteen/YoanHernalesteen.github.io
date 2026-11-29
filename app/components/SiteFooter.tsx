import { Link } from "react-router";

import { site } from "~/content/site";
import { useI18n } from "~/i18n";
import { pagePath } from "~/i18n/paths";

export function SiteFooter() {
  const { lang, t } = useI18n();
  return (
    <footer className="bg-night text-night-muted">
      <div className="page flex flex-wrap justify-between gap-3 py-6 text-[13px]">
        <span>
          © {site.copyrightYear} {site.name}
        </span>
        <span className="flex flex-wrap gap-x-4 gap-y-2">
          <span className="font-mono">
            {t.footer.builtWith} ·{" "}
            <a href={site.repository} className="text-night-ink underline">
              {t.footer.sourceCode}
            </a>
          </span>
          <Link
            to={pagePath(lang, "legal")}
            className="text-night-ink underline"
          >
            {t.footer.legal}
          </Link>
        </span>
      </div>
    </footer>
  );
}
