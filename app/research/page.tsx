import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui/section";
import { AchievementExplorer } from "@/components/achievements/achievement-explorer";

export const metadata: Metadata = {
  title: "Научная деятельность",
  description: "Публикации, доклады на конференциях и зарегистрированные результаты исследовательской работы."
};

export default function ResearchPage() {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Наука"
          title="Научная деятельность"
          description="Тема выпускной квалификационной работы — приватность транзакций Bitcoin — доведена до зарегистрированного инструмента, публикаций и доклада на конференции."
        />
        <AchievementExplorer initialCategory="science" />
      </Container>
    </section>
  );
}
