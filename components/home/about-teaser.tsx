import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/section";
import { buttonStyles } from "@/components/ui/button";

export function AboutTeaser() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[0.4fr_0.6fr] lg:gap-16">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
          Коротко обо мне
        </p>
        <div>
          <p className="text-lg leading-relaxed text-text-primary sm:text-xl">
            Заканчиваю обучение по направлению «Информационная безопасность» в
            СПбГУТ с дипломом с отличием. Мой фокус — доводить исследования
            до практического результата: тема выпускной работы про
            приватность транзакций Bitcoin превратилась в зарегистрированный
            инструмент, публикации и доклад на конференции, а не осталась
            текстом на бумаге.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-text-secondary">
            Параллельно закрываю практические пробелы через CTF, буткемпы и
            платформы вроде Hack The Box и PortSwigger Web Security Academy —
            рассматриваю роли SOC/Security Analyst, Junior Pentester, Blue
            Team и Junior DevSecOps.
          </p>
          <Link
            href="/about"
            className={buttonStyles("secondary", "sm", "mt-6 inline-flex")}
          >
            Полная история <ArrowRight size={14} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
