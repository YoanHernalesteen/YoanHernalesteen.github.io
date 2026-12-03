import { config } from "@fortawesome/fontawesome-svg-core";
import { useEffect } from "react";
import {
  isRouteErrorResponse,
  Link,
  Meta,
  Links,
  Outlet,
  useLocation,
  Scripts,
  ScrollRestoration,
} from "react-router";

import { startAnalytics } from "~/analytics";
import { SiteFooter } from "~/components/SiteFooter";
import { SiteHeader } from "~/components/SiteHeader";
import { i18nFor, LangProvider, langFromPath, useI18n } from "~/i18n";
import { pagePath } from "~/i18n/paths";
import { themeInitScript } from "~/theme";

import type { Route } from "./+types/root";
// Polices hébergées avec le site : aucune requête vers Google (RGPD, performance).
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/space-grotesk";
// Le CSS des icônes est inclus dans le build, et non injecté par JavaScript :
// sans lui, les pages prérendues afficheraient des icônes géantes au chargement.
import "@fortawesome/fontawesome-svg-core/styles.css";
import "./app.css";

config.autoAddCss = false;

// Le SVG pour les navigateurs récents, le .ico pour les autres, et le PNG
// pour l'écran d'accueil des iPhone. Fichiers générés depuis favicon.svg.
export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/favicon.ico", sizes: "any" },
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { lang, t } = i18nFor(langFromPath(useLocation().pathname));
  return (
    // suppressHydrationWarning : le script ci-dessous peut ajouter data-theme
    // sur <html> avant que React ne reprenne la main ; c'est voulu.
    <html lang={lang} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Applique le thème enregistré avant l'affichage (pas de flash). */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <Meta />
        <Links />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <LangProvider value={lang}>
          <a
            href="#contenu"
            className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-[10px] focus:bg-surface focus:px-4 focus:py-2 focus:text-ink"
          >
            {t.skipToContent}
          </a>
          <SiteHeader />
          {/* Pleine largeur : chaque page gère ses bandeaux et ses conteneurs. */}
          <main id="contenu" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </LangProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  useEffect(() => startAnalytics(), []);
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const { lang, t } = useI18n();
  if (isRouteErrorResponse(error) && error.status === 404) {
    return (
      <div className="page py-16">
        <h1 className="font-display text-4xl font-bold">{t.notFound.title}</h1>
        <p className="mt-4 text-lg text-muted">{t.notFound.text}</p>
        <Link
          to={pagePath(lang, "home")}
          className="mt-4 inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
        >
          {t.notFound.back}
        </Link>
      </div>
    );
  }

  const stack =
    import.meta.env.DEV && error instanceof Error ? error.stack : undefined;

  return (
    <div className="page py-16">
      <h1 className="font-display text-4xl font-bold">{t.error.title}</h1>
      <p className="mt-4 text-lg text-muted">{t.error.text}</p>
      {stack && (
        <pre className="mt-4 w-full overflow-x-auto p-4">
          <code>{stack}</code>
        </pre>
      )}
    </div>
  );
}
