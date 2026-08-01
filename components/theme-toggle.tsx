"use client";

import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "./theme-provider";

const options = [
  { value: "light" as const, icon: Sun, label: "Светлая тема" },
  { value: "system" as const, icon: Monitor, label: "Системная тема" },
  { value: "dark" as const, icon: Moon, label: "Тёмная тема" }
];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center gap-0.5 rounded-full border border-border bg-surface/80 p-1">
      {options.map(({ value, icon: Icon, label }) => {
        const active = theme === value;
        return (
          <button
            key={value}
            type="button"
            aria-label={label}
            aria-pressed={active}
            onClick={() => setTheme(value)}
            className={`relative flex h-7 w-7 items-center justify-center rounded-full transition-colors duration-200 ${
              active
                ? "bg-accent text-white"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            <Icon size={14} strokeWidth={2} />
          </button>
        );
      })}
    </div>
  );
}
