import {
  type RouteConfig,
  index,
  prefix,
  route,
} from "@react-router/dev/routes";

// Les segments doivent correspondre à ceux de app/i18n/paths.ts (un test
// le vérifie).
export default [
  index("routes/home.tsx"),
  route("dev", "routes/dev.tsx"),
  route("produit", "routes/produit.tsx"),
  route("cas", "routes/cases.tsx"),
  route("cas/:slug", "routes/case.tsx"),
  route("mentions-legales", "routes/legal.tsx"),
  // Pages anglaises : les mêmes fichiers, servis sous /en.
  ...prefix("en", [
    index("routes/home.tsx", { id: "en/home" }),
    route("dev", "routes/dev.tsx", { id: "en/dev" }),
    route("cases", "routes/cases.tsx", { id: "en/cases" }),
    route("cases/:slug", "routes/case.tsx", { id: "en/case" }),
    route("legal-notice", "routes/legal.tsx", { id: "en/legal" }),
  ]),
  // Fichiers générés au build (routes « ressource », sans composant).
  route("sitemap.xml", "routes/sitemap.ts"),
  route("robots.txt", "routes/robots.ts"),
] satisfies RouteConfig;
