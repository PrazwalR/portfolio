"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";

import { cn } from "@/lib/utils";

type Theme = "dark" | "light";

/** Browser chrome colour per theme, matching --background in globals.css. */
const THEME_COLOR: Record<Theme, string> = {
  dark: "#0b0c0f",
  light: "#f7f6f2",
};

function readTheme(): Theme {
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.remove(theme === "dark" ? "light" : "dark");
  root.classList.add(theme);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLOR[theme]);
}

/**
 * Night / day switch. The inline script in app/layout.tsx applies the stored
 * theme before paint; this button flips it, persists the choice, and keeps
 * the browser's theme-color in step. Where View Transitions are supported the
 * new theme opens as a circle from the button; reduced motion swaps instantly.
 * Icons are chosen by CSS (`dark:`), so the first render is already correct.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const current = readTheme();
    setTheme(current);
    applyTheme(current);

    // another tab changed it
    const onStorage = (e: StorageEvent) => {
      if (e.key !== "theme") return;
      const next: Theme = e.newValue === "light" ? "light" : "dark";
      applyTheme(next);
      setTheme(next);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const next: Theme = readTheme() === "light" ? "dark" : "light";
    const commit = () => {
      applyTheme(next);
      setTheme(next);
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* private mode: the switch still works for this visit */
      }
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof document.startViewTransition !== "function") {
      commit();
      return;
    }

    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => flushSync(commit));
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 560,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {
        /* transition skipped: the theme is already applied */
      });
  };

  const label =
    theme === null
      ? "Toggle light and night mode"
      : theme === "dark"
        ? "Switch to light mode"
        : "Switch to night mode";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      data-cursor="link"
      className={cn(
        "group relative inline-flex size-9 items-center justify-center rounded border border-rule text-muted-foreground transition-colors duration-fast hover:border-accent hover:text-accent",
        className
      )}
    >
      <Sun
        aria-hidden
        className="hidden size-4 transition-transform duration-slow ease-out group-hover:rotate-45 dark:block"
      />
      <Moon
        aria-hidden
        className="block size-4 transition-transform duration-slow ease-out group-hover:-rotate-12 dark:hidden"
      />
    </button>
  );
}
