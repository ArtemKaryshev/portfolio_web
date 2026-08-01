import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, SectionHeading } from "@/components/ui/section";
import { AchievementExplorer } from "@/components/achievements/achievement-explorer";
import { CATEGORIES, CategoryId } from "@/lib/data/achievements";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.id }));
}

export function generateMetadata({
  params
}: {
  params: { category: string };
}): Metadata {
  const category = CATEGORIES.find((c) => c.id === params.category);
  return { title: category ? category.name : "Категория" };
}

export default function AchievementsCategoryPage({
  params
}: {
  params: { category: string };
}) {
  const category = CATEGORIES.find((c) => c.id === params.category);
  if (!category) notFound();

  return (
    <section className="py-14 sm:py-20">
      <Container>
        <SectionHeading eyebrow="Категория" title={category.name} />
        <AchievementExplorer initialCategory={category.id as CategoryId} />
      </Container>
    </section>
  );
}
