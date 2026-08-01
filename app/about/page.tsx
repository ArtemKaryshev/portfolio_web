import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Обо мне",
  description:
    "Студент 4 курса СПбГУТ по направлению «Информационная безопасность»: практика в пентесте, SIEM/IDS/DLP, представление решений Positive Technologies на ПМЭФ."
};

const TOOL_GROUPS = [
  {
    title: "Инструменты пентеста",
    items: ["Kali Linux", "Burp Suite", "Nmap", "Metasploit", "Wireshark"]
  },
  {
    title: "SIEM / IDS / DLP",
    items: ["ELK", "Splunk (SIEM)", "Suricata (IDS)", "Falcongaze (DLP)"]
  },
  {
    title: "Протоколы и модели",
    items: ["TCP/IP", "DNS", "HTTP/HTTPS", "OSI", "MITRE ATT&CK", "Cyber Kill Chain", "OWASP Top 10"]
  },
  {
    title: "Администрирование и разработка",
    items: ["Windows Active Directory", "Linux", "Python"]
  }
];

export default function AboutPage() {
  return (
    <section className="py-14 sm:py-20">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="История" title="Обо мне" />

        <div className="space-y-5 text-[15px] leading-relaxed text-text-secondary">
          <p>
            Заканчиваю 4 курс СПбГУТ им. проф. М.А. Бонч-Бруевича по
            направлению «Информационная безопасность» — с прицелом на роль
            специалиста по защите информации и анализу угроз, где теория
            подкрепляется реальной практикой, а не остаётся в конспектах.
          </p>
          <p>
            Работаю с инструментами пентеста — Kali Linux, Burp Suite, Nmap,
            Metasploit, Wireshark: искал уязвимости, разбирал сетевой трафик
            и векторы атак в CTF-соревнованиях и учебных задачах. В учебной
            среде выстраивал взаимодействие со стеком мониторинга и защиты —
            ELK, SIEM (Splunk), IDS (Suricata), DLP (Falcongaze).
          </p>
          <p>
            Свободно ориентируюсь в сетевых протоколах TCP/IP, DNS,
            HTTP/HTTPS и модели OSI, а угрозы анализирую через призму MITRE
            ATT&CK, Cyber Kill Chain и OWASP Top 10. Администрирую Windows
            Active Directory и Linux, автоматизирую задачи на Python.
          </p>
          <p>
            В июне 2025 и 2026 года представлял решения{" "}
            <span className="font-medium text-text-primary">
              Positive Technologies
            </span>{" "}
            на Петербургском международном экономическом форуме — консультировал
            посетителей стенда по PT NGFW, MaxPatrol O2, Standoff и другим
            продуктам компании.
          </p>
          <p>
            Практику подтверждаю результатами: финалист студенческих
            межвузовских CTF-батлов GIS Days 2023 (8 место), участник
            CTF-соревнований «Киберколизей 3» и T-CTF 2025, а прогресс на
            Hack The Box можно посмотреть в открытом профиле.
          </p>
        </div>

        <a
          href="https://app.hackthebox.com/users/1524079?profile-top-tab=machines&ownership-period=1M&profile-bottom-tab=prolabs"
          target="_blank"
          rel="noopener noreferrer"
          className={buttonStyles("secondary", "sm", "mt-6 inline-flex")}
        >
          Профиль на Hack The Box <ExternalLink size={14} />
        </a>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {TOOL_GROUPS.map((group) => (
            <Card key={group.title} className="p-5">
              <h3 className="font-display text-sm font-semibold text-text-primary">
                {group.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <Link
          href="/skills"
          className={buttonStyles("ghost", "sm", "mt-8 inline-flex")}
        >
          Все компетенции с подтверждающими достижениями <ArrowRight size={14} />
        </Link>
      </Container>
    </section>
  );
}
