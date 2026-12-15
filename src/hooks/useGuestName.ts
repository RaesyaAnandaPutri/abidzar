import { useMemo } from "react";

/**
 * Reads guest name from `?to=Nama%20Tamu` URL parameter, falling back to polite default.
 */
export function useGuestName(fallback = "Bapak/Ibu/Saudara/i"): string {
  return useMemo(() => {
    if (typeof window === "undefined") return fallback;
    const param = new URLSearchParams(window.location.search).get("to")?.trim();
    return param && param.length > 0 ? param : fallback;
  }, [fallback]);
}
