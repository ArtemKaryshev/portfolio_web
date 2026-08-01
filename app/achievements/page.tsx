import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui/section";
import { AchievementExplorer } from "@/components/achievements/achievement-explorer";

export const metadata: Metadata = {
  title: "Достижения",
  description:
    "Каталог достижений: научные публикации, зарегистрированные программы для ЭВМ, CTF, курсы, стипендии и олимпиады."
};

export default function AchievementsPage({
  searchParams
}: {
  searchParams: { skill?: string };
}) {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Каталог"
          title="Достижения"
          description="Все подтверждённые результаты в одном месте: ищите по названию, организации, году, категории, тегу или навыку."
        />
        <AchievementExplorer initialQuery={searchParams.skill ?? ""} />
      </Container>
    </section>
  );
}
