import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { positionings } from "~/content/positioning";
import { i18nFor, LangProvider, langFromPath } from "~/i18n";
import { casePath } from "~/i18n/paths";

import { SiteHeader } from "./SiteHeader";

const analytics = vi.hoisted(() => ({ track: vi.fn() }));
vi.mock("~/analytics", () => analytics);

// Comme dans le site, la langue vient de l'adresse (fournie par la mise en
// page racine).
function renderHeaderAt(path: string) {
  const Stub = createRoutesStub([{ path: "*", Component: SiteHeader }]);
  render(
    <LangProvider value={langFromPath(path)}>
      <Stub initialEntries={[path]} />
    </LangProvider>,
  );
}

describe("SiteHeader", () => {
  it("affiche les liens de navigation principaux", () => {
    renderHeaderAt("/");

    expect(screen.getByRole("link", { name: "Études de cas" })).toHaveAttribute(
      "href",
      "/cas",
    );
    expect(screen.getByRole("link", { name: "Parcours" })).toHaveAttribute(
      "href",
      "/#parcours",
    );
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "#contact",
    );
  });

  it("reste sur la page pour le contact de l'accueil, même avec la barre finale de GitHub Pages", () => {
    renderHeaderAt("/en/");

    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "#contact",
    );
  });

  it("renvoie vers le contact de l'accueil depuis une page sans bloc contact", () => {
    renderHeaderAt("/cas");

    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "/#contact",
    );
  });

  it("propose le CV Product Manager de la langue de la page, /dev compris", () => {
    for (const path of ["/", "/dev", "/en", "/en/dev"]) {
      const lang = langFromPath(path);
      renderHeaderAt(path);

      expect(
        screen.getByRole("link", { name: i18nFor(lang).t.header.cv }),
        path,
      ).toHaveAttribute("href", positionings.pm.cvHref[lang]);
      cleanup();
    }
  });

  it("ouvre et ferme le menu mobile", () => {
    renderHeaderAt("/");
    const button = screen.getByRole("button", { name: "Ouvrir le menu" });

    expect(button).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(button);
    expect(
      screen.getByRole("button", { name: "Fermer le menu" }),
    ).toHaveAttribute("aria-expanded", "true");

    fireEvent.keyDown(screen.getByRole("navigation"), { key: "Escape" });
    expect(
      screen.getByRole("button", { name: "Ouvrir le menu" }),
    ).toHaveAttribute("aria-expanded", "false");
  });

  it("affiche la langue de destination et mène à la même page en anglais", () => {
    renderHeaderAt("/dev");

    const link = screen.getByRole("link", { name: /^EN/ });
    expect(link).toHaveAttribute("href", "/en/dev");
    expect(link).toHaveAttribute("hreflang", "en");
  });

  it("ramène d'une étude anglaise à la même étude en français", () => {
    const slug = "ellii-recommandation-ateliers";
    renderHeaderAt(casePath("en", slug));

    expect(screen.getByRole("link", { name: /^FR/ })).toHaveAttribute(
      "href",
      casePath("fr", slug),
    );
  });

  it("mesure le téléchargement du CV depuis l'en-tête, avec la langue", () => {
    renderHeaderAt("/en");

    fireEvent.click(
      screen.getByRole("link", { name: i18nFor("en").t.header.cv }),
    );

    expect(analytics.track).toHaveBeenCalledWith("cv_downloaded", {
      place: "header",
      lang: "en",
    });
  });
});
