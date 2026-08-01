import Link from "next/link";
import { ArrowRight, FolderGit2 } from "lucide-react";
import { PROJECTS } from "@/lib/data/projects";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Container, SectionHeading } from "@/components/ui/section";
import { buttonStyles } from "@/components/ui/button";

export function FeaturedProjects() {
  const projects = PROJECTS.filter((p) => p.featured);

  return (
    <section className="bg-surface/40 py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Практика"
          title="Избранные проекты"
          description="Инструменты, доведённые от идеи до официальной регистрации и публикаций — не учебные упражнения, а рабочий код."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {projects.map((p) => (
            <Card key={p.slug} className="flex flex-col gap-4 p-6">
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
              <Link
                href={`/projects/${p.slug}`}
                className={buttonStyles("ghost", "sm", "mt-auto self-start !px-0")}
              >
                Подробнее о проекте <ArrowRight size={14} />
              </Link>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
