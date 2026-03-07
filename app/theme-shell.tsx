"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "mymind-theme";

type Theme = "light" | "dark";

function SunIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 1.5v3" />
      <path d="M12 19.5v3" />
      <path d="M4.58 4.58l2.12 2.12" />
      <path d="M17.3 17.3l2.12 2.12" />
      <path d="M1.5 12h3" />
      <path d="M19.5 12h3" />
      <path d="M4.58 19.42l2.12-2.12" />
      <path d="M17.3 6.7l2.12-2.12" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M15.2 2.55a9.75 9.75 0 1 0 6.25 15.9A8.7 8.7 0 0 1 15.2 2.55Z" />
    </svg>
  );
}

export function ThemeShell({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const storedTheme = window.localStorage.getItem(STORAGE_KEY);

    if (storedTheme === "light" || storedTheme === "dark") {
      setTheme(storedTheme);
      return;
    }

    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      setTheme("dark");
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const nextTheme = theme === "light" ? "dark" : "light";

  return (
    <main className="shell">
      <div className="frame">
        <header className="heroBar">
          <div className="heroCopy">
            <p className="shellLabel">Harness Engineering Playground</p>
            <p className="shellTitle">mymind</p>
          </div>
          <button
            type="button"
            className="themeToggle"
            onClick={() => setTheme(nextTheme)}
            aria-label={`Switch to ${nextTheme} theme`}
            aria-pressed={theme === "dark"}
          >
            <span className="themeToggleTrack">
              <span className="themeToggleIcon themeToggleIconSun">
                <SunIcon />
              </span>
              <span className="themeToggleIcon themeToggleIconMoon">
                <MoonIcon />
              </span>
            </span>
          </button>
        </header>
        {children}
      </div>
    </main>
  );
}
