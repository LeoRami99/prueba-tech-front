"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { FaRegMoon, FaRegSun } from "react-icons/fa6";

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
    // Acceso a localStorage bloqueado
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

    }
    applyThemeToDocument(next);
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  const baseClasses = compact
    ? "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-foreground/85 transition-colors hover:bg-background hover:text-primary dark:hover:bg-surface-muted dark:hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    : "inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-foreground transition-colors hover:border-accent hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title="Switch theme (light/dark)"
      aria-label="Switch theme (light/dark)"
      aria-pressed={theme === "dark"}
      suppressHydrationWarning
      className={`${baseClasses} ${className}`.trim()}
    >
      <span className="theme-icon-light items-center gap-1.5">
        <FaRegMoon />
        {!compact && <span>Dark</span>}
      </span>

      <span className="theme-icon-dark items-center gap-1.5">
        <FaRegSun />
        {!compact && <span>Light</span>}
      </span>
    </button>
  );
}
