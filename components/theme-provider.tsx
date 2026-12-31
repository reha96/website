"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

const ThemeContext = createContext<{
  theme: Theme;
  toggle: () => void;
}>({ theme: "light", toggle: () => {} });

function getSystemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getStoredTheme(): Theme | null {
  try {
    const stored = localStorage.getItem("theme");
    return stored === "dark" || stored === "light" ? stored : null;
  } catch {
    return null;
  }
}

function applyThemeToDom(resolved: Theme, stored: Theme | null) {
  document.documentElement.classList.toggle("dark", resolved === "dark");
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", stored ?? "light dark");
  }
}

/**
 * Provides theme context and manages dark/light mode state.
 * Follows system preference by default; persists manual overrides without
 * stripping the pre-paint dark class during hydration.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const sync = () => {
      const stored = getStoredTheme();
      const resolved = stored ?? getSystemTheme();
      setTheme(resolved);
      applyThemeToDom(resolved, stored);
    };

    sync();

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onMediaChange = () => {
      if (getStoredTheme() === null) {
        sync();
      }
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === null || e.key === "theme") {
        sync();
      }
    };

    mq.addEventListener("change", onMediaChange);
    window.addEventListener("storage", onStorage);
    return () => {
      mq.removeEventListener("change", onMediaChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const toggle = () => {
    const system = getSystemTheme();
    const next: Theme = theme === "dark" ? "light" : "dark";
    const stored: Theme | null = next === system ? null : next;

    try {
      if (stored === null) {
        localStorage.removeItem("theme");
      } else {
        localStorage.setItem("theme", stored);
      }
    } catch {
      // Apply the chosen theme even if storage is unavailable
    }

    setTheme(next);
    applyThemeToDom(next, stored);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
