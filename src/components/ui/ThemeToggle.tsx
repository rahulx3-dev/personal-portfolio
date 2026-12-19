"use client";

import { useTheme } from "@/components/layout/ThemeProvider";

export function ThemeToggle() {
  const { resolvedTheme, mounted, toggleTheme } = useTheme();

  const label = !mounted
    ? "Toggle color theme"
    : resolvedTheme === "dark"
      ? "Switch to light theme"
      : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-background px-3 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
    >
      {!mounted ? (
        <span aria-hidden="true">Theme</span>
      ) : resolvedTheme === "dark" ? (
        <span>Light</span>
      ) : (
        <span>Dark</span>
      )}
    </button>
  );
}
