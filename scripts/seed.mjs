// Перенос данных из lib/data/achievements.json в Supabase.
// Запуск: node scripts/seed.mjs
// Требует переменные окружения NEXT_PUBLIC_SUPABASE_URL и SUPABASE_SERVICE_ROLE_KEY
// (например, через `set -a && source .env.local && set +a && node scripts/seed.mjs`).

import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
  console.error(
    "Не заданы NEXT_PUBLIC_SUPABASE_URL и/или SUPABASE_SERVICE_ROLE_KEY. Смотрите .env.local.example."
  );
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
  auth: { persistSession: false }
});

const dataPath = path.join(__dirname, "..", "lib", "data", "achievements.json");
const data = JSON.parse(readFileSync(dataPath, "utf-8"));

async function seedCategories() {
  const rows = data.categories.map((c) => ({ id: c.id, name: c.name, order: c.order }));
  const { error } = await supabase.from("categories").upsert(rows);
  if (error) throw error;
  console.log(`✔ categories: ${rows.length}`);
}

async function seedAchievements() {
  const rows = data.achievements.map((a) => ({
    id: a.id,
    title: a.title,
    description: a.description,
    organization: a.organization,
    category: a.category,
    subcategory: a.subcategory ?? "",
    date: a.date,
    location: a.location,
    importance_level: a.importance_level ?? 3,
    tags: a.tags ?? [],
    skills: a.skills ?? [],
    related_project: a.related_project ?? null,
    show_on_home: !!a.show_on_home
  }));
  const { error } = await supabase.from("achievements").upsert(rows);
  if (error) throw error;
  console.log(`✔ achievements: ${rows.length}`);
}

async function seedPlatforms() {
  const rows = (data.platforms ?? []).map((p) => ({
    id: p.id,
    name: p.name,
    username: p.username ?? null,
    url: p.url,
    stats: p.stats ?? {}
  }));
  if (rows.length === 0) return;
  const { error } = await supabase.from("platforms").upsert(rows);
  if (error) throw error;
  console.log(`✔ platforms: ${rows.length}`);
}

try {
  await seedCategories();
  await seedAchievements();
  await seedPlatforms();
  console.log("Готово. Данные перенесены в Supabase.");
} catch (err) {
  console.error("Ошибка при переносе данных:", err);
  process.exit(1);
}
