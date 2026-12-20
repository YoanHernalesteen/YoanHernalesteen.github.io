import { fireEvent, render, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { cases, featuredCases } from "~/content/cases";
import { positionings } from "~/content/positioning";
import { career, games, heroCompanies } from "~/content/profile";
import { site } from "~/content/site";
import { speedrunActivities } from "~/content/speedrun";
import { testimonialsFor } from "~/content/testimonials";
import { i18nFor, LangProvider } from "~/i18n";
import { pagePath } from "~/i18n/paths";
import { LANGS } from "~/i18n/types";

import type { Route } from "./+types/home";
import Home, { meta } from "./home";

const { t } = i18nFor("fr");

const analytics = vi.hoisted(() => ({ track: vi.fn() }));
vi.mock("~/analytics", () => analytics);

beforeEach(() => {
  analytics.track.mockClear();
});

function homeMeta(pathname = "/") {
  return meta({ location: { pathname } } as Route.MetaArgs);
}

function personIn(tags: ReturnType<typeof homeMeta>) {
  const tag = tags.find((entry) => "script:ld+json" in entry);
  return tag && "script:ld+json" in tag ? tag["script:ld+json"] : {};
}

function renderHome() {
  const Stub = createRoutesStub([{ path: "/", Component: Home }]);
  render(<Stub />);
}

describe("Home", () => {
  it("montre ma photo dans l'introduction, avec un texte alternatif dans chaque langue", () => {
    for (const lang of LANGS) {
      const Stub = createRoutesStub([{ path: "/", Component: Home }]);
      const { unmount } = render(
        <LangProvider value={lang}>
          <Stub />
        </LangProvider>,
      );

      const hero = screen.getByRole("heading", { level: 1 }).closest("section");
      if (!hero) throw new Error("introduction introuvable");
      const photo = within(hero).getByRole("img", {
        name: i18nFor(lang).t.home.photoAlt,
      });
      expect(photo.getAttribute("src"), lang).toBeTruthy();
      unmount();
    }
  });

  it("a un seul titre principal", () => {
    renderHome();

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("donne une description courte, que Google et LinkedIn n'auront pas à couper", () => {
    const description = homeMeta().find(
      (tag) => "name" in tag && tag.name === "description",
    );

    expect(description).toBeDefined();
    expect(
      String(description && "content" in description ? description.content : "")
        .length,
    ).toBeLessThanOrEqual(160);
  });

  it("décrit Yoan aux moteurs de recherche avec une fiche Person (JSON-LD)", () => {
    const person = personIn(homeMeta());

    expect(person).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Person",
      name: site.name,
      url: `${site.url}/`,
      jobTitle: site.jobTitle,
    });
    expect(person).toHaveProperty("sameAs", [site.linkedin, site.github]);
    // Sur l'accueil anglais, la fiche pointe vers l'accueil anglais.
    expect(personIn(homeMeta("/en"))).toHaveProperty("url", `${site.url}/en/`);
  });

  it("propose sous l'introduction le CV et les études de cas, sans renvoyer vers le profil développeur", () => {
    renderHome();

    const hero = screen.getByRole("heading", { level: 1 }).closest("section");
    if (!hero) throw new Error("introduction introuvable");
    const hrefs = within(hero)
      .getAllByRole("link")
      .map((link) => link.getAttribute("href") ?? "");

    expect(hrefs).toContain(positionings.pm.cvHref.fr);
    // L'accueil reste centré sur le Product Management.
    expect(hrefs).not.toContain("/dev");
  });

  it("mène depuis l'introduction à la page de toutes les études de cas, dans chaque langue", () => {
    for (const lang of LANGS) {
      const Stub = createRoutesStub([{ path: "/", Component: Home }]);
      const { unmount } = render(
        <LangProvider value={lang}>
          <Stub />
        </LangProvider>,
      );

      const hero = screen.getByRole("heading", { level: 1 }).closest("section");
      if (!hero) throw new Error("introduction introuvable");
      const hrefs = within(hero)
        .getAllByRole("link")
        .map((link) => link.getAttribute("href"));
      expect(hrefs, lang).toContain(pagePath(lang, "cases"));
      unmount();
    }
  });

  it("nomme les entreprises de mon parcours sous l'introduction, logos en décoration", () => {
    renderHome();

    const hero = screen.getByRole("heading", { level: 1 }).closest("section");
    if (!hero) throw new Error("introduction introuvable");
    const list = within(hero).getByRole("list", {
      name: t.home.companiesLabel,
    });

    expect(
      within(list)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(heroCompanies.map((company) => company.name));
    for (const logo of list.querySelectorAll("img")) {
      // Le nom est écrit à côté du logo.
      expect(logo).toHaveAttribute("alt", "");
    }
  });

  it("range les entreprises et écoles de la plus récente à la plus ancienne, comme le parcours", () => {
    const startYears = heroCompanies.map((company) => {
      const step = career.find((each) =>
        each.details.fr.includes(company.name),
      );
      if (!step) throw new Error(`${company.name} absent du parcours`);
      return step.startYear;
    });

    expect(startYears).toEqual([...startYears].sort((a, b) => b - a));
  });

  it("met en avant les études de cas choisies, celles de l'angle actif d'abord", () => {
    renderHome();

    const section = document.getElementById("etudes-de-cas");
    if (!section) throw new Error("section des études de cas introuvable");
    const titles = within(section)
      .getAllByRole("heading", { level: 3 })
      .map((h) => h.textContent);

    expect(titles).toEqual(
      featuredCases(cases, "produit").map((c) => c.title.fr),
    );
  });

  it("affiche les recommandations de l'accueil", () => {
    renderHome();

    const section = screen.getByRole("region", {
      name: `${t.home.testimonialsLabel} ${t.home.testimonialsTitle}`,
    });
    // Les citations affichées, dans l'ordre (le texte complet déplié peut
    // répéter la phrase : on vise donc les blockquote).
    const quotes = Array.from(section.querySelectorAll("blockquote")).map(
      (quote) => quote.textContent,
    );

    expect(quotes).toEqual(
      testimonialsFor("accueil").map(({ highlight }) => highlight.fr),
    );
  });

  it("contient les sections Parcours et Contact visées par l'en-tête", () => {
    renderHome();

    expect(document.getElementById("parcours")).not.toBeNull();
    expect(document.getElementById("contact")).not.toBeNull();
  });

  it("étiquette chaque étape du parcours comme formation ou poste", () => {
    renderHome();

    const timeline = document.getElementById("parcours");
    if (!timeline) throw new Error("section parcours introuvable");
    for (const step of career) {
      expect(
        within(timeline).getByText(
          `${t.home.careerKinds[step.kind]} · ${step.period.fr}`,
        ),
      ).toBeInTheDocument();
    }
  });

  it("montre les jeux choisis et renvoie vers la liste complète", () => {
    renderHome();

    const link = document.querySelector('a[href="/cas#jeux"]');
    const section = link?.closest("section");
    if (!section) throw new Error("section des jeux introuvable");

    expect(
      within(section)
        .getAllByRole("heading", { level: 3 })
        .map((h) => h.textContent),
    ).toEqual(
      games.filter((game) => game.highlighted).map((game) => game.title.fr),
    );
  });

  it("relie chaque jeu à son étude de cas, avec un lien qui nomme le jeu", () => {
    renderHome();

    const linked = games.filter((game) => game.highlighted && game.caseSlug);
    expect(linked.length).toBeGreaterThan(0);
    for (const game of linked) {
      // Le nom du jeu rend le lien compréhensible hors de sa carte.
      expect(
        screen.getByRole("link", {
          name: (name) =>
            name.startsWith(t.cases.readCase) && name.endsWith(game.title.fr),
        }),
      ).toHaveAttribute("href", `/cas/${game.caseSlug}`);
    }
  });

  it("laisse les crédits MobyGames à la liste complète des jeux", () => {
    renderHome();

    // Le lien est sur /cas, sous tous les jeux (voir cases.test.tsx).
    expect(document.querySelector(`a[href="${site.mobygames}"]`)).toBeNull();
  });

  it("ajoute une icône décorative devant chaque étiquette", () => {
    renderHome();

    const timeline = document.getElementById("parcours");
    if (!timeline) throw new Error("section parcours introuvable");
    const icons = timeline.querySelectorAll("li svg");

    expect(icons).toHaveLength(career.length);
    for (const icon of icons) {
      // Masquée aux lecteurs d'écran : l'étiquette écrite suffit.
      expect(icon).toHaveAttribute("aria-hidden", "true");
    }
  });

  it("affiche le logo des entreprises qui en ont un, en décoration", () => {
    renderHome();

    const timeline = document.getElementById("parcours");
    if (!timeline) throw new Error("section parcours introuvable");
    const logos = Array.from(timeline.querySelectorAll("li img"));

    expect(logos.length).toBeGreaterThan(0);
    expect(logos.map((logo) => logo.getAttribute("src"))).toEqual(
      career.flatMap((step) => (step.logo ? [step.logo] : [])),
    );
    for (const logo of logos) {
      // Le nom de l'entreprise est écrit juste à côté.
      expect(logo).toHaveAttribute("alt", "");
    }
  });

  it("présente les activités speedrun, avec leurs liens et des logos décoratifs", () => {
    renderHome();

    const section = screen.getByRole("region", {
      name: `${t.home.speedrunEyebrow} ${t.home.speedrunTitle}`,
    });
    for (const activity of speedrunActivities) {
      expect(
        within(section).getByRole("heading", {
          level: 3,
          name: activity.name.fr,
        }),
      ).toBeInTheDocument();
      for (const link of activity.links ?? []) {
        const element = within(section).getByRole("link", { name: link.label });
        expect(element).toHaveAttribute("href", link.href);
        expect(element.querySelector("svg")).toHaveAttribute(
          "aria-hidden",
          "true",
        );
      }
      if (activity.caseSlug) {
        expect(
          within(section).getByRole("link", { name: /étude de cas/ }),
        ).toHaveAttribute("href", `/cas/${activity.caseSlug}`);
      }
    }
    for (const article of within(section).getAllByRole("article")) {
      // Logo décoratif : l'événement est déjà nommé dans le texte.
      expect(article.querySelector("img")).toHaveAttribute("alt", "");
    }
  });

  it("montre LinkedIn et GitHub dans le contact, avec une icône décorative", () => {
    renderHome();

    const contact = document.getElementById("contact");
    if (!contact) throw new Error("pas de bloc contact");
    for (const href of [site.linkedin, site.github]) {
      const link = contact.querySelector(`a[href="${href}"]`);
      expect(link?.querySelector("svg"), href).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    }
  });

  it("ne propose que le CV Product Manager dans le bloc contact", () => {
    renderHome();

    const contact = document.getElementById("contact");
    if (!contact) throw new Error("pas de bloc contact");
    const cvLinks = Array.from(contact.querySelectorAll('a[href$=".pdf"]'));

    expect(cvLinks.map((link) => link.getAttribute("href"))).toEqual([
      positionings.pm.cvHref.fr,
    ]);
  });

  it("mesure le téléchargement du CV, depuis l'introduction et depuis le contact", () => {
    renderHome();

    const hero = screen.getByRole("heading", { level: 1 }).closest("section");
    const contact = document.getElementById("contact");
    if (!hero || !contact) throw new Error("section introuvable");
    for (const [container, place] of [
      [hero, "hero"],
      [contact, "contact"],
    ] as const) {
      const link = container.querySelector('a[href$=".pdf"]');
      if (!link) throw new Error(`pas de CV : ${place}`);
      fireEvent.click(link);

      expect(analytics.track).toHaveBeenLastCalledWith("cv_downloaded", {
        place,
        lang: "fr",
      });
    }
  });
});
