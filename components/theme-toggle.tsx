"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function useThemeActions() {
  const { resolvedTheme, setTheme } = useTheme();
  return {
    toggle: () => setTheme(resolvedTheme === "light" ? "dark" : "light"),
    light: () => setTheme("light"),
    dark: () => setTheme("dark"),
  };
}

export function ThemeToggle() {
  const { toggle } = useThemeActions();
  return (
    <button className="icon-button theme-toggle" type="button" aria-label="切换主题" title="切换星海暗夜与空间站浅色" onClick={toggle}>
      <Sun className="sun" size={17} />
      <Moon className="moon" size={17} />
    </button>
  );
}
