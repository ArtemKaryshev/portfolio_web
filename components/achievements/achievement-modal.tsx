"use client";

import { useEffect } from "react";
import { X, FileText, Download } from "lucide-react";
import { Achievement, getCategory } from "@/lib/data/achievements";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";

export function AchievementModal({
  achievement,
  onClose
}: {
  achievement: Achievement | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!achievement) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [achievement, onClose]);

  if (!achievement) return null;
  const category = getCategory(achievement.category);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-0 backdrop-blur-sm animate-fade-in sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={achievement.title}
        onClick={(e) => e.stopPropagation()}
        className="glass-card relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-3xl p-6 shadow-soft-lg sm:rounded-3xl sm:p-8"
      >
        <button
          type="button"
          aria-label="Закрыть"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-border text-text-secondary hover:text-text-primary"
        >
          <X size={16} />
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <Badge>{category?.name ?? achievement.category}</Badge>
          <Badge>{achievement.subcategory}</Badge>
        </div>

        <h2 className="mt-4 font-display text-xl font-semibold leading-snug text-text-primary">
          {achievement.title}
        </h2>
        <p className="mt-1 text-sm text-text-secondary">
          {achievement.organization}
          {achievement.location ? ` · ${achievement.location}` : ""}
        </p>

        <p className="mt-5 text-[15px] leading-relaxed text-text-secondary">
          {achievement.description}
        </p>

        {achievement.skills.length > 0 && (
          <div className="mt-5">
            <p className="mb-2 font-mono text-xs uppercase tracking-wide text-text-tertiary">
              Приобретённые навыки
            </p>
            <div className="flex flex-wrap gap-1.5">
              {achievement.skills.map((s) => (
                <span
                  key={s}
                  className="rounded-md bg-surface-2 px-2 py-1 text-xs text-text-secondary"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-7 flex flex-wrap gap-3 border-t border-border pt-6">
          <button type="button" className={buttonStyles("secondary", "sm")} disabled>
            <FileText size={13} /> Открыть документ
          </button>
          <button type="button" className={buttonStyles("secondary", "sm")} disabled>
            <Download size={13} /> Скачать PDF
          </button>
        </div>
        <p className="mt-2 font-mono text-[11px] text-text-tertiary">
          Просмотр и скачивание документов подключится вместе с Supabase Storage.
        </p>
      </div>
    </div>
  );
}
