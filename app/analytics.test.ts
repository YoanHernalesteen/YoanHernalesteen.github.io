import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const posthog = vi.hoisted(() => ({ init: vi.fn(), capture: vi.fn() }));
vi.mock("posthog-js", () => ({ default: posthog }));

// Chaque test repart d'un module neuf : la mesure n'a pas encore démarré.
async function loadAnalytics() {
  vi.resetModules();
  return import("./analytics");
}

beforeEach(() => {
  posthog.init.mockClear();
  posthog.capture.mockClear();
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("la mesure d'audience", () => {
  it("ne démarre pas en développement ni pendant les tests", async () => {
    const { startAnalytics } = await loadAnalytics();

    startAnalytics();
    await vi.dynamicImportSettled();

    expect(posthog.init).not.toHaveBeenCalled();
  });

  it("démarre en production, sans cookie, sur les serveurs européens", async () => {
    vi.stubEnv("PROD", true);
    const { startAnalytics } = await loadAnalytics();

    startAnalytics();
    await vi.dynamicImportSettled();

    expect(posthog.init).toHaveBeenCalledOnce();
    expect(posthog.init.mock.calls[0][1]).toMatchObject({
      api_host: "https://eu.i.posthog.com",
      cookieless_mode: "always",
      autocapture: false,
      disable_session_recording: true,
    });
  });

  it("n'envoie un événement qu'une fois la mesure démarrée", async () => {
    vi.stubEnv("PROD", true);
    const { startAnalytics, track } = await loadAnalytics();

    track("cv_downloaded", { place: "header" });
    await vi.dynamicImportSettled();
    expect(posthog.capture).not.toHaveBeenCalled();

    startAnalytics();
    track("cv_downloaded", { place: "header" });
    await vi.dynamicImportSettled();
    expect(posthog.capture).toHaveBeenCalledWith("cv_downloaded", {
      place: "header",
    });
  });
});
