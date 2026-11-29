import { useRef } from "react";

// Un clic arrivé moins de 400 ms après le précédent est ignoré : un double
// clic (ou un double toucher) ne ramène pas aussitôt à l'état de départ.
export const TOGGLE_DELAY_MS = 400;

// Renvoie une fonction à appeler à chaque clic : elle dit si le clic compte.
export function useRapidClickGuard() {
  const lastClick = useRef(-Infinity);

  return () => {
    const now = Date.now();
    if (now - lastClick.current < TOGGLE_DELAY_MS) return false;
    lastClick.current = now;
    return true;
  };
}
