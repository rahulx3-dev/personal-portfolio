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
      className="inline-flex h-8 items-center justify-center border border-border bg-background px-3 text-[11px] font-medium uppercase tracking-[0.12em] text-foreground hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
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
