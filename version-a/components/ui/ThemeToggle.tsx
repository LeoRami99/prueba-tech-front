"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import Button from "@/components/ui/Button";

type Theme = "light" | "dark";

type ThemeToggleProps = {
  compact?: boolean;
  className?: string;
};

const STORAGE_KEY = "theme";
const THEME_EVENT = "landing-theme-change";

function resolveCurrentTheme(): Theme {
  if (typeof window === "undefined") return "light";
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "dark" || attr === "light") return attr;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
  } catch {
    // Accesso a localStorage non disponibile
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyThemeToDocument(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.style.colorScheme = theme;
}

function subscribeTheme(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const handleSystemChange = (event: MediaQueryListEvent) => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored !== "dark" && stored !== "light") {
        applyThemeToDocument(event.matches ? "dark" : "light");
        onStoreChange();
      }
    } catch {
      applyThemeToDocument(event.matches ? "dark" : "light");
      onStoreChange();
    }
  };

  window.addEventListener(THEME_EVENT, onStoreChange);
  mediaQuery.addEventListener("change", handleSystemChange);

  return () => {
    window.removeEventListener(THEME_EVENT, onStoreChange);
    mediaQuery.removeEventListener("change", handleSystemChange);
  };
}

export default function ThemeToggle({
  compact = false,
  className = "",
}: ThemeToggleProps) {
  const theme = useSyncExternalStore<Theme>(
    subscribeTheme,
    resolveCurrentTheme,
    () => "light"
  );

  useLayoutEffect(() => {
    applyThemeToDocument(resolveCurrentTheme());
  }, []);

  const toggleTheme = () => {
    const next: Theme = resolveCurrentTheme() === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignora se lo storage è bloccato dal browser
    }
    applyThemeToDocument(next);
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <Button
      variant={compact ? "ghost" : "secondary"}
      size={compact ? "icon" : "xs"}
      onClick={toggleTheme}
      title="Cambia tra tema chiaro e tema scuro"
      aria-label="Cambia tra tema chiaro e tema scuro"
      aria-pressed={theme === "dark"}
      suppressHydrationWarning
      className={`${compact ? "rounded-full" : "rounded-lg font-medium"} ${className}`.trim()}
    >
      <span className="theme-icon-light items-center gap-1.5">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
        </svg>
        {!compact && <span>Scuro</span>}
      </span>

      <span className="theme-icon-dark items-center gap-1.5">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5 text-accent"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
        {!compact && <span>Chiaro</span>}
      </span>
    </Button>
  );
}
