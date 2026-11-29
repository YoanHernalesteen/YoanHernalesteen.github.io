import { act, fireEvent, render, screen } from "@testing-library/react";
import { createRoutesStub, useLocation } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { LangProvider, langFromPath } from "~/i18n";

import { LanguageToggle } from "./LanguageToggle";
import { TOGGLE_DELAY_MS } from "./useRapidClickGuard";

// Le bouton reste affiché d'une page à l'autre, comme dans l'en-tête ; la
// langue suit l'adresse, comme le fait la mise en page racine.
function Page() {
  const { pathname } = useLocation();
  return (
    <LangProvider value={langFromPath(pathname)}>
      <LanguageToggle />
      <p data-testid="path">{pathname}</p>
    </LangProvider>
  );
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
});

afterEach(() => {
  vi.useRealTimers();
});

describe("LanguageToggle", () => {
  it("ignore le 2e clic d'un double clic, pour ne pas revenir aussitôt à la langue de départ", () => {
    const Stub = createRoutesStub([{ path: "*", Component: Page }]);
    render(<Stub initialEntries={["/dev"]} />);

    act(() => fireEvent.click(screen.getByRole("link")));
    act(() => fireEvent.click(screen.getByRole("link")));
    expect(screen.getByTestId("path")).toHaveTextContent("/en/dev");

    // Passé le délai, un nouveau clic ramène au français.
    vi.advanceTimersByTime(TOGGLE_DELAY_MS);
    act(() => fireEvent.click(screen.getByRole("link")));
    expect(screen.getByTestId("path")).toHaveTextContent(/^\/dev$/);
  });
});
