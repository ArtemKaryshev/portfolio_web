import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ACHIEVEMENTS, getCategory } from "@/lib/data/achievements";

export const metadata: Metadata = {
  title: "Профессиональное развитие",
  description: "Курсы, буткемпы и тренинги — хронология непрерывного развития компетенций."
};

const TIMELINE_CATEGORIES = ["courses", "business", "olympiad"];

export default function DevelopmentPage() {
  const items = ACHIEVEMENTS.filter((a) => TIMELINE_CATEGORIES.includes(a.category)).sort(
    (a, b) => (a.date ?? "").localeCompare(b.date ?? "")
  );

  return (
    <section className="py-14 sm:py-20">
      <Container className="max-w-3xl">
        <SectionHeading
          eyebrow="Рост"
          title="Профессиональное развитие"
          description="Курсы, буткемпы и тренинги в хронологическом порядке — от первого сертификата до последнего пройденного модуля."
        />

        <div className="relative space-y-6 border-l border-border pl-6">
          {items.map((item) => {
            const category = getCategory(item.category);
            return (
              <div key={item.id} className="relative">
                <span className="absolute -left-[1.85rem] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
                <p className="font-mono text-xs text-text-tertiary">
                  {item.date
                    ? new Intl.DateTimeFormat("ru-RU", {
                        year: "numeric",
                        month: "long"
                      }).format(new Date(item.date))
                    : "Дата уточняется"}
                </p>
                <Card className="mt-2 p-4">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2">
                    <Badge>{category?.name}</Badge>
                  </div>
                  <h3 className="font-display text-sm font-semibold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-text-secondary">{item.organization}</p>
                </Card>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
