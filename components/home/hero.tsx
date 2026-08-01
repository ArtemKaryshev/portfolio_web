import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/section";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 sm:pt-24">
      <Container className="grid items-center gap-12 pb-16 sm:pb-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        <div className="animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-xs text-text-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Открыт к предложениям · Junior / стажировка
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-text-primary sm:text-5xl lg:text-[3.4rem]">
            Артем Карышев.
            <br />
            <span className="text-accent">Кибербезопасность</span> от теории
            до кода.
          </h1>

          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-text-secondary">
            Студент 4 курса СПбГУТ (факультет кибербезопасности, диплом с
            отличием). Довожу исследования до результата: две
            зарегистрированные программы для ЭВМ, научные публикации и
            практика в CTF и пентесте — не просто список курсов, а
            рабочие инструменты.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/achievements" className={buttonStyles("primary", "md")}>
              Посмотреть достижения <ArrowRight size={15} />
            </Link>
            <Link href="/projects" className={buttonStyles("secondary", "md")}>
              Проекты
            </Link>
            <Link
              href="/resume.pdf"
              target="_blank"
              className={buttonStyles("secondary", "md")}
            >
              <Download size={14} /> Резюме
            </Link>
            <Link href="/contacts" className={buttonStyles("ghost", "md")}>
              Связаться
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-text-tertiary">
            <span>10.03.01 · Информационная безопасность</span>
            <span className="hidden h-1 w-1 rounded-full bg-text-tertiary sm:block" />
            <span>2 РИД зарегистрировано</span>
            <span className="hidden h-1 w-1 rounded-full bg-text-tertiary sm:block" />
            <span>3 научные публикации</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm animate-fade-in [animation-delay:200ms]">
          <div className="glass-card relative aspect-[4/5] w-full overflow-hidden rounded-3xl">
            <Image
              src="/images/hero-photo.jpg"
              alt="Артем Карышев"
              fill
              priority
              sizes="(min-width: 1024px) 24rem, 90vw"
              className="object-cover object-[center_20%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-border bg-bg/80 p-4 backdrop-blur">
              <p className="font-mono text-[11px] text-text-tertiary">whoami</p>
              <p className="mt-1 text-sm font-medium text-text-primary">
                Артем Карышев · Кибербезопасность
              </p>
              <p className="text-xs text-text-secondary">СПбГУТ, факультет КБ</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
