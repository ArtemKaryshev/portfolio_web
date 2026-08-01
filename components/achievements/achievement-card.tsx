import { FileText, ExternalLink } from "lucide-react";
import { Achievement, getCategory } from "@/lib/data/achievements";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

function formatDate(date: string | null) {
  if (!date) return "Дата уточняется";
  return new Intl.DateTimeFormat("ru-RU", { year: "numeric", month: "long" }).format(
    new Date(date)
  );
}

export function AchievementCard({
  achievement,
  onOpen
}: {
  achievement: Achievement;
  onOpen?: (achievement: Achievement) => void;
}) {
  const category = getCategory(achievement.category);

  return (
    <Card
      role={onOpen ? "button" : undefined}
      tabIndex={onOpen ? 0 : undefined}
      onClick={() => onOpen?.(achievement)}
      onKeyDown={(e) => {
        if (onOpen && (e.key === "Enter" || e.key === " ")) onOpen(achievement);
      }}
      className="group flex cursor-pointer flex-col gap-3 p-5 hover:-translate-y-0.5 hover:shadow-soft-lg focus-visible:-translate-y-0.5"
    >
      <div className="flex items-start justify-between gap-3">
        <Badge>{category?.name ?? achievement.category}</Badge>
        <span className="font-mono text-[11px] text-text-tertiary">
          {formatDate(achievement.date)}
        </span>
      </div>

      <h3 className="font-display text-[15px] font-semibold leading-snug text-text-primary">
        {achievement.title}
      </h3>

      <p className="text-sm text-text-secondary">{achievement.organization}</p>

      <p className="line-clamp-2 text-[13px] leading-relaxed text-text-tertiary opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        {achievement.description}
      </p>

      <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
        {achievement.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-text-secondary"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-1.5 pt-1 text-xs text-accent">
        <FileText size={13} /> Подробнее <ExternalLink size={11} />
      </div>
    </Card>
  );
}
