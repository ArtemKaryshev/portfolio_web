"use client";

import { useState, useTransition } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CATEGORIES, Achievement } from "@/lib/data/achievements";

interface AchievementFormProps {
  action: (formData: FormData) => Promise<void>;
  initial?: Partial<Achievement>;
  submitLabel: string;
}

function Field({
  label,
  children
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-text-secondary">{label}</label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary";

export function AchievementForm({ action, initial, submitLabel }: AchievementFormProps) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (formData: FormData) => {
    setError(null);
    startTransition(async () => {
      try {
        await action(formData);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Не удалось сохранить достижение.");
      }
    });
  };

  return (
    <form action={handleSubmit} className="space-y-6">
      <Card className="space-y-4 p-6">
        <Field label="Название">
          <input
            name="title"
            required
            defaultValue={initial?.title}
            className={inputClass}
          />
        </Field>

        <Field label="Описание">
          <textarea
            name="description"
            rows={4}
            defaultValue={initial?.description}
            className={inputClass}
          />
        </Field>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Организация">
            <input
              name="organization"
              defaultValue={initial?.organization}
              className={inputClass}
            />
          </Field>
          <Field label="Место">
            <input
              name="location"
              defaultValue={initial?.location ?? ""}
              className={inputClass}
            />
          </Field>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Категория">
            <select
              name="category"
              required
              defaultValue={initial?.category}
              className={inputClass}
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Подкатегория">
            <input
              name="subcategory"
              defaultValue={initial?.subcategory ?? ""}
              className={inputClass}
            />
          </Field>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Дата">
            <input
              type="date"
              name="date"
              defaultValue={initial?.date ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Уровень важности (1–5)">
            <input
              type="number"
              name="importance_level"
              min={1}
              max={5}
              defaultValue={initial?.importance_level ?? 3}
              className={inputClass}
            />
          </Field>
        </div>

        <Field label="Приобретённые навыки (через запятую)">
          <input
            name="skills"
            defaultValue={initial?.skills?.join(", ")}
            placeholder="Kali Linux, Burp Suite, Nmap"
            className={inputClass}
          />
        </Field>

        <Field label="Теги (через запятую)">
          <input
            name="tags"
            defaultValue={initial?.tags?.join(", ")}
            placeholder="CTF, финалист"
            className={inputClass}
          />
        </Field>

        <Field label="Связанный проект (slug, необязательно)">
          <input
            name="related_project"
            defaultValue={initial?.related_project ?? ""}
            placeholder="bitcoin-privacy-tool"
            className={inputClass}
          />
        </Field>

        <Field label="Внешняя ссылка (необязательно)">
          <input
            type="url"
            name="link"
            defaultValue={initial?.link ?? ""}
            className={inputClass}
          />
        </Field>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Изображение (файл, необязательно)">
            <input type="file" name="image_file" accept="image/*" className={inputClass} />
          </Field>
          <Field label="PDF-документ (файл, необязательно)">
            <input type="file" name="pdf_file" accept="application/pdf" className={inputClass} />
          </Field>
        </div>

        <label className="flex items-center gap-2 text-sm text-text-secondary">
          <input
            type="checkbox"
            name="show_on_home"
            defaultChecked={initial?.show_on_home}
            className="h-4 w-4 rounded border-border"
          />
          Показывать на главной странице
        </label>

        {error && <p className="text-sm text-danger">{error}</p>}

        <Button type="submit" disabled={pending}>
          {pending ? "Сохраняем..." : submitLabel}
        </Button>
      </Card>
    </form>
  );
}
