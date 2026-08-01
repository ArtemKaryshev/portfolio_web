import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FolderGit2 } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PROJECTS } from "@/lib/data/projects";

export const metadata: Metadata = {
  title: "Проекты",
  description: "Кейсы проектов: зарегистрированные программы для ЭВМ и другие практические разработки."
};

export default function ProjectsPage() {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Практика"
          title="Проекты"
          description="Каждый проект доведён до конкретного результата — регистрации, публикации или рабочего прототипа."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {PROJECTS.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`}>
              <Card className="flex h-full flex-col gap-4 p-6 hover:-translate-y-0.5 hover:shadow-soft-lg">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <FolderGit2 size={18} />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wide text-accent">
                    {p.tagline}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-text-primary">
                    {p.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <Badge key={s}>{s}</Badge>
                  ))}
                </div>
                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                  Подробнее <ArrowRight size={14} />
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
