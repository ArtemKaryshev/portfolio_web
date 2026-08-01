"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  Achievement,
  CATEGORIES,
  CategoryId,
  getAvailableYears,
  searchAchievements
} from "@/lib/data/achievements";
import { AchievementCard } from "./achievement-card";
import { AchievementModal } from "./achievement-modal";

export function AchievementExplorer({
  initialCategory = "all",
  initialQuery = ""
}: {
  initialCategory?: CategoryId | "all";
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CategoryId | "all">(initialCategory);
  const [year, setYear] = useState<number | "all">("all");
  const [active, setActive] = useState<Achievement | null>(null);

  const years = useMemo(() => getAvailableYears(), []);
  const results = useMemo(
    () => searchAchievements({ query, category, year }),
    [query, category, year]
  );

  return (
    <div>
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-text-tertiary"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по названию, организации, навыку, тегу..."
            className="w-full rounded-full border border-border bg-surface py-2.5 pl-10 pr-4 text-sm text-text-primary placeholder:text-text-tertiary focus-visible:outline-2 focus-visible:outline-accent"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as CategoryId | "all")}
          className="rounded-full border border-border bg-surface px-4 py-2.5 text-sm text-text-primary"
          aria-label="Фильтр по категории"
        >
          <option value="all">Все категории</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={year}
          onChange={(e) =>
            setYear(e.target.value === "all" ? "all" : Number(e.target.value))
          }
          className="rounded-full border border-border bg-surface px-4 py-2.5 text-sm text-text-primary"
          aria-label="Фильтр по году"
        >
          <option value="all">Все годы</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>

      <p className="mb-5 text-sm text-text-tertiary">
        Найдено: {results.length}{" "}
        {results.length === 1 ? "достижение" : results.length < 5 ? "достижения" : "достижений"}
      </p>

      {results.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border py-16 text-center text-text-secondary">
          Ничего не найдено — попробуйте изменить запрос или сбросить фильтры.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((a) => (
            <AchievementCard key={a.id} achievement={a} onOpen={setActive} />
          ))}
        </div>
      )}

      <AchievementModal achievement={active} onClose={() => setActive(null)} />
    </div>
  );
}
