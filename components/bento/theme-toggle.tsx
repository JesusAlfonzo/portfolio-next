"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const handleToggle = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="Alternar tema claro u oscuro"
      className="inline-flex h-7 items-center gap-2 rounded-[3px] border border-border bg-background px-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground cursor-pointer"
    >
      <span className="inline-flex items-center gap-2 dark:hidden">
        <Moon className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
        <span>OSCURO</span>
      </span>
      <span className="hidden items-center gap-2 dark:inline-flex">
        <Sun className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
        <span>CLARO</span>
      </span>
    </button>
  );
}
