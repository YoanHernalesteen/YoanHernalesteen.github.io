import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";

import { positionings } from "~/content/positioning";
import { i18nFor, LangProvider, langFromPath } from "~/i18n";
import { casePath } from "~/i18n/paths";

import { SiteHeader } from "./SiteHeader";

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

  it("renvoie vers le contact de l'accueil depuis une page sans bloc contact", () => {
    renderHeaderAt("/cas");

    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "/#contact",
    );
  });

  it("propose le CV Product Manager partout, /dev compris", () => {
    for (const path of ["/", "/dev"]) {
      renderHeaderAt(path);

      expect(
        screen.getByRole("link", { name: "Télécharger mon CV" }),
        path,
      ).toHaveAttribute("href", positionings.pm.cvHref);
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

  it("propose la même page en anglais, avec sa langue annoncée", () => {
    renderHeaderAt("/dev");

    const link = screen.getByRole("link", { name: /^EN/ });
    expect(link).toHaveAttribute("href", "/en/dev");
    expect(link).toHaveAttribute("hreflang", "en");
    expect(link).toHaveAttribute("lang", "en");
  });

  it("montre la langue de la page comme active, sans lien vers elle-même", () => {
    renderHeaderAt("/dev");

    const group = screen.getByRole("group", {
      name: i18nFor("fr").t.header.languages,
    });
    expect(group.querySelector("[aria-current]")).toHaveTextContent(/^FR/);
    expect(
      within(group).queryByRole("link", { name: /^FR/ }),
    ).not.toBeInTheDocument();
  });

  it("ramène d'une étude anglaise à la même étude en français", () => {
    const slug = "ellii-recommandation-ateliers";
    renderHeaderAt(casePath("en", slug));

    expect(screen.getByRole("link", { name: /^FR/ })).toHaveAttribute(
      "href",
      casePath("fr", slug),
    );
  });
});
