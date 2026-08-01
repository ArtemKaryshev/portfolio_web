import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui/section";
import { SkillGrid } from "@/components/skills/skill-grid";

export const metadata: Metadata = {
  title: "Компетенции",
  description: "Навыки, сгруппированные по направлениям, с подтверждающими достижениями."
};

export default function SkillsPage() {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Навыки"
          title="Компетенции"
          description="Заполненный кружок означает, что навык подтверждён конкретным достижением — нажмите, чтобы увидеть, каким именно. Пустой кружок — навык в активном изучении."
        />
        <SkillGrid />
      </Container>
    </section>
  );
}
