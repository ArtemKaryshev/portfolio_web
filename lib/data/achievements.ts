import raw from "./achievements.json";

export type CategoryId =
  | "science"
  | "ip"
  | "ctf"
  | "hackathon"
  | "courses"
  | "olympiad"
  | "scholarship"
  | "volunteering"
  | "business"
  | "academic";

export interface Category {
  id: CategoryId;
  name: string;
  order: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  organization: string;
  category: CategoryId;
  subcategory: string;
  date: string | null;
  location: string | null;
  importance_level: number;
  tags: string[];
  skills: string[];
  related_project?: string;
  show_on_home: boolean;
}

export interface PlatformProfile {
  id: string;
  name: string;
  username?: string;
  url: string;
  stats: Record<string, unknown>;
}

// Данные ниже — статический снапшот. В следующей фазе (Supabase) эти же
// функции будут выполнять запросы к БД без изменений на стороне UI.
export const CATEGORIES: Category[] = raw.categories as Category[];
export const ACHIEVEMENTS: Achievement[] = raw.achievements as Achievement[];
export const PLATFORM_PROFILES: PlatformProfile[] = (raw as any).platforms ?? [];

export function getCategory(id: CategoryId): Category | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function getAchievementsByCategory(id: CategoryId): Achievement[] {
  return ACHIEVEMENTS.filter((a) => a.category === id).sort(
    (a, b) => (b.date ?? "").localeCompare(a.date ?? "")
  );
}

export function getFeaturedAchievements(): Achievement[] {
  return ACHIEVEMENTS.filter((a) => a.show_on_home).sort(
    (a, b) => b.importance_level - a.importance_level
  );
}

export function getAllSkillsFromAchievements(): string[] {
  const set = new Set<string>();
  ACHIEVEMENTS.forEach((a) => a.skills.forEach((s) => set.add(s)));
  return Array.from(set).sort();
}

export function getAchievementsBySkill(skill: string): Achievement[] {
  return ACHIEVEMENTS.filter((a) => a.skills.includes(skill));
}

export interface SearchFilters {
  query?: string;
  category?: CategoryId | "all";
  year?: number | "all";
}

export function searchAchievements({ query, category, year }: SearchFilters): Achievement[] {
  return ACHIEVEMENTS.filter((a) => {
    if (category && category !== "all" && a.category !== category) return false;
    if (year && year !== "all") {
      const y = a.date ? new Date(a.date).getFullYear() : null;
      if (y !== year) return false;
    }
    if (query) {
      const q = query.toLowerCase();
      const haystack = [
        a.title,
        a.description,
        a.organization,
        a.subcategory,
        ...a.tags,
        ...a.skills
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  }).sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

export function getAvailableYears(): number[] {
  const years = new Set<number>();
  ACHIEVEMENTS.forEach((a) => {
    if (a.date) years.add(new Date(a.date).getFullYear());
  });
  return Array.from(years).sort((a, b) => b - a);
}
