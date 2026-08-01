import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui/section";
import { PlatformCard } from "@/components/platforms/platform-card";
import { PLATFORM_PROFILES } from "@/lib/data/achievements";
import { CONTACTS } from "@/lib/data/contacts";
import { ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";

const EXTRA_LINKS = CONTACTS.filter((c) =>
  ["github", "linkedin", "hh"].includes(c.id)
);

export const metadata: Metadata = {
  title: "Практические платформы",
  description: "Актуальная статистика с Hack The Box, PortSwigger Web Security Academy и других площадок."
};

export default function PlatformsPage() {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Практика"
          title="Практические платформы"
          description="Реальный прогресс на площадках, где навыки проверяются практикой, а не только курсом."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {PLATFORM_PROFILES.map((p) => (
            <PlatformCard key={p.id} platform={p} />
          ))}

          {EXTRA_LINKS.map((c) => (
            <Card key={c.id} className="flex items-center justify-between gap-3 p-6">
              <div>
                <h3 className="font-display text-base font-semibold text-text-primary">
                  {c.label}
                </h3>
                <p className="mt-1 font-mono text-xs text-text-tertiary">{c.value}</p>
              </div>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-text-secondary hover:text-accent"
                aria-label={`Открыть ${c.label}`}
              >
                <ExternalLink size={14} />
              </a>
            </Card>
          ))}
        </div>

        <p className="mt-8 font-mono text-xs text-text-tertiary">
          Статистика HTB/PortSwigger обновляется вручную через админ-панель; в будущем
          возможна автоматическая синхронизация, если у площадки появится публичный API.
        </p>
      </Container>
    </section>
  );
}
