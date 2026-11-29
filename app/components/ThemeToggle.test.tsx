import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { mockSystemTheme } from "~/test/mockSystemTheme";
import { resetThemeMemory, THEME_STORAGE_KEY } from "~/theme";

import { ThemeToggle } from "./ThemeToggle";
import { TOGGLE_DELAY_MS } from "./useRapidClickGuard";

beforeEach(() => {
  localStorage.clear();
  resetThemeMemory();
  delete document.documentElement.dataset.theme;
  mockSystemTheme("light");
  // Horloge contrôlée : le bouton ignore un clic trop rapproché du précédent.
  vi.useFakeTimers({ toFake: ["Date"] });
});

afterEach(() => {
  vi.useRealTimers();
});

describe("ThemeToggle", () => {
  it("est un interrupteur « Thème sombre »", () => {
    render(<ThemeToggle />);

    expect(
      screen.getByRole("button", { name: "Thème sombre" }),
    ).toBeInTheDocument();
  });

  it("reflète le thème du navigateur par défaut", () => {
    mockSystemTheme("dark");

    render(<ThemeToggle />);

    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  });

  it("bascule entre clair et sombre, et mémorise le choix", () => {
    render(<ThemeToggle />);
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-pressed", "false");

    act(() => fireEvent.click(button));
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");

    vi.advanceTimersByTime(TOGGLE_DELAY_MS);
    act(() => fireEvent.click(button));
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
  });

  it("ignore le 2e clic d'un double clic, pour ne pas revenir aussitôt au thème de départ", () => {
    render(<ThemeToggle />);
    const button = screen.getByRole("button");

    act(() => fireEvent.click(button));
    act(() => fireEvent.click(button));
    expect(button).toHaveAttribute("aria-pressed", "true");

    // Passé le délai, un nouveau clic rebascule normalement.
    vi.advanceTimersByTime(TOGGLE_DELAY_MS);
    act(() => fireEvent.click(button));
    expect(button).toHaveAttribute("aria-pressed", "false");
  });

  it("reprend le choix enregistré lors d'une visite précédente", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "dark");

    render(<ThemeToggle />);

    expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  });
});
