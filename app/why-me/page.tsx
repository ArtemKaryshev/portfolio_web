import type { Metadata } from "next";
import { Sparkles, Target, TrendingUp, Users } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/section";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Почему именно я",
  description: "Ключевые аргументы: от исследования до продукта, практика в CTF и пентесте, признание и постоянный рост."
};

const ARGUMENTS = [
  {
    icon: Target,
    title: "Довожу исследования до результата",
    text: "Тема выпускной работы про приватность Bitcoin — не просто текст: она стала зарегистрированной программой для ЭВМ, двумя публикациями и докладом на конференции. Так же подхожу к любой задаче — от идеи до работающего результата."
  },
  {
    icon: Sparkles,
    title: "Практика, а не только теория",
    text: "Работаю руками с Kali Linux, Burp Suite, Nmap, Metasploit, Wireshark; разбираюсь в стеке SIEM/IDS/DLP (Splunk, Suricata, Falcongaze, ELK). Участвую в CTF и продолжаю практиковаться на Hack The Box и PortSwigger Web Security Academy."
  },
  {
    icon: TrendingUp,
    title: "Подтверждённое признание",
    text: "Диплом с отличием, звание «Лучший выпускник» в номинации «Научная деятельность», стипендии Президента РФ, Правительства РФ и Альфа-Банка — рост оценён не только мной."
  },
  {
    icon: Users,
    title: "Опыт коммуникации с индустрией",
    text: "Представлял решения Positive Technologies (PT NGFW, MaxPatrol O2, Standoff) на Петербургском международном экономическом форуме в 2025 и 2026 годах — умею объяснять сложные технические продукты разной аудитории."
  }
];

export default function WhyMePage() {
  return (
    <section className="py-14 sm:py-20">
      <Container className="max-w-3xl">
        <SectionHeading
          eyebrow="Итог"
          title="Почему именно я"
          description="Коротко — то, что стоит знать перед собеседованием."
        />

        <div className="space-y-5">
          {ARGUMENTS.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="flex gap-4 p-6">
              <div className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Icon size={18} />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-text-primary">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">{text}</p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
