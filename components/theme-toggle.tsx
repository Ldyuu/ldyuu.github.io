"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function useThemeActions() {
  const { resolvedTheme, setTheme } = useTheme();
  return {
    toggle: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
    followSystem: () => setTheme("system"),
  };
}

export function ThemeToggle() {
  const { toggle } = useThemeActions();
  return (
    <button className="icon-button theme-toggle" aria-label="Toggle color theme" title="Toggle color theme" onClick={toggle}>
      <Moon className="moon" size={17} />
      <Sun className="sun" size={17} />
    </button>
  );
}
