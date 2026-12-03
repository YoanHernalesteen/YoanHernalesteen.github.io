import type { PostHog } from "posthog-js";

// Mesure d'audience avec PostHog, hébergé dans l'Union européenne, en mode
// sans cookie : rien n'est écrit dans le navigateur, et les visiteurs sont
// comptés grâce à un identifiant anonyme calculé sur les serveurs de PostHog.
// Ce mode doit aussi être activé dans les réglages du projet PostHog.
// La clé du projet est publique par nature : elle permet seulement d'envoyer
// des événements, pas de les lire.
const PROJECT_KEY = "phc_paHWe7yB2VfzRroAuCpqJGu4yKgifoepUNTw9AfSkq8P";
const HOST = "https://eu.i.posthog.com";

export type AnalyticsEvent = "cv_downloaded" | "language_switched";

let client: Promise<PostHog> | null = null;

// Démarre la mesure, en production seulement. La bibliothèque est chargée
// à part, après l'affichage de la page, pour ne pas la ralentir.
export function startAnalytics(): void {
  if (!import.meta.env.PROD || client) return;

  client = import("posthog-js").then(({ default: posthog }) => {
    posthog.init(PROJECT_KEY, {
      api_host: HOST,
      cookieless_mode: "always",
      // Une page vue au chargement, puis à chaque changement d'adresse.
      capture_pageview: "history_change",
      // Seuls les événements choisis ci-dessous sont envoyés.
      autocapture: false,
      disable_session_recording: true,
    });
    return posthog;
  });
}

// Sans effet tant que la mesure n'a pas démarré (développement, tests).
export function track(
  event: AnalyticsEvent,
  properties: Record<string, string>,
): void {
  void client?.then((posthog) => posthog.capture(event, properties));
}
