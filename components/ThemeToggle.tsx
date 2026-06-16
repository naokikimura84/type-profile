"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const storageKey = "type-profile-theme";

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  window.localStorage.setItem(storageKey, theme);
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    const initialTheme = saved === "light" || saved === "dark" ? saved : preferred;

    setTheme(initialTheme);
    applyTheme(initialTheme);
  }, []);

  function selectTheme(nextTheme: Theme) {
    setTheme(nextTheme);
    applyTheme(nextTheme);
  }

  return (
    <fieldset
      aria-label="表示モード"
      className="flex rounded-card border border-border bg-surface p-1 text-xs font-semibold text-muted"
    >
      <legend className="sr-only">表示モード</legend>
      <label
        className={`focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent flex cursor-pointer items-center gap-1 rounded-card px-2 py-1 transition ${
          theme === "light" ? "bg-background text-foreground" : "hover:text-foreground"
        }`}
      >
        <input
          checked={theme === "light"}
          className="sr-only"
          name="theme"
          onChange={() => selectTheme("light")}
          type="radio"
          value="light"
        />
        <i aria-hidden="true" className="fa-solid fa-sun text-[11px]" />
        <span className="hidden sm:inline">Light</span>
      </label>
      <label
        className={`focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent flex cursor-pointer items-center gap-1 rounded-card px-2 py-1 transition ${
          theme === "dark" ? "bg-background text-foreground" : "hover:text-foreground"
        }`}
      >
        <input
          checked={theme === "dark"}
          className="sr-only"
          name="theme"
          onChange={() => selectTheme("dark")}
          type="radio"
          value="dark"
        />
        <i aria-hidden="true" className="fa-solid fa-moon text-[11px]" />
        <span className="hidden sm:inline">Dark</span>
      </label>
    </fieldset>
  );
}
