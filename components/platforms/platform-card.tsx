import { ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { PlatformProfile } from "@/lib/data/achievements";

function formatKey(key: string) {
  return key
    .replace(/_/g, " ")
    .replace(/^\w/, (c) => c.toUpperCase());
}

function formatValue(value: unknown): string {
  if (Array.isArray(value)) return value.join(", ");
  if (typeof value === "boolean") return value ? "Да" : "Нет";
  return String(value);
}

export function PlatformCard({ platform }: { platform: PlatformProfile }) {
  return (
    <Card className="flex flex-col gap-4 p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-base font-semibold text-text-primary">
            {platform.name}
          </h3>
          {platform.username && (
            <p className="font-mono text-xs text-text-tertiary">@{platform.username}</p>
          )}
        </div>
        <a
          href={platform.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-text-secondary hover:text-accent"
          aria-label={`Открыть профиль на ${platform.name}`}
        >
          <ExternalLink size={14} />
        </a>
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
        {Object.entries(platform.stats).map(([key, value]) => (
          <div key={key}>
            <dt className="font-mono text-[11px] uppercase tracking-wide text-text-tertiary">
              {formatKey(key)}
            </dt>
            <dd className="mt-0.5 text-sm text-text-primary">{formatValue(value)}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
