import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedAchievements, getCategory } from "@/lib/data/achievements";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Container, SectionHeading } from "@/components/ui/section";
import { buttonStyles } from "@/components/ui/button";

export function FeaturedAchievements() {
  const items = getFeaturedAchievements().slice(0, 6);

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Ключевые результаты"
            title="Избранные достижения"
            description="Патенты, публикации и признание, которые лучше всего показывают, чем я занимаюсь и как довожу проекты до результата."
          />
          <Link
            href="/achievements"
            className={buttonStyles("secondary", "sm", "mb-10 hidden sm:inline-flex")}
          >
            Все достижения <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((a) => {
            const category = getCategory(a.category);
            return (
              <Link key={a.id} href="/achievements">
                <Card className="flex h-full flex-col gap-3 p-5 hover:-translate-y-0.5 hover:shadow-soft-lg">
                  <div className="flex items-center justify-between gap-3">
                    <Badge>{category?.name}</Badge>
                  </div>
                  <h3 className="font-display text-[15px] font-semibold leading-snug text-text-primary">
                    {a.title}
                  </h3>
                  <p className="text-sm text-text-secondary">{a.organization}</p>
                </Card>
              </Link>
            );
          })}
        </div>

        <Link
          href="/achievements"
          className={buttonStyles("secondary", "sm", "mt-8 inline-flex sm:hidden")}
        >
          Все достижения <ArrowRight size={14} />
        </Link>
      </Container>
    </section>
  );
}
