import { useEffect, useState } from "react";

const key = "neto.city.motion";
type Mode = "on" | "off" | "reduce";

// Respect the system setting until the visitor chooses a setting for the site.
export function useCityMotion() {
  const [mode, setMode] = useState<Mode>("reduce");
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(key);
      } catch {
        /* Private browsing */
      }
      setMode(
        saved === "on" || saved === "off"
          ? saved
          : preference.matches
            ? "reduce"
            : "on",
      );
    }
    function visibility() {
      document.documentElement.toggleAttribute(
        "data-background",
        document.hidden,
      );
    }
    sync();
    visibility();
    document.addEventListener("visibilitychange", visibility);
    preference.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      document.documentElement.removeAttribute("data-background");
      preference.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.motion = mode;
    return () => {
      delete document.documentElement.dataset.motion;
    };
  }, [mode]);
  function toggle() {
    const next = mode === "on" ? "off" : "on";
    setMode(next);
    try {
      localStorage.setItem(key, next);
    } catch {
      /* Keep the in-memory choice. */
    }
  }
  return { paused: mode !== "on", toggle };
}
