import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Github, FileText, ArrowLeft } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { PROJECTS, getProject } from "@/lib/data/projects";
import { ACHIEVEMENTS } from "@/lib/data/achievements";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProject(params.slug);
  return { title: project ? project.title : "Проект" };
}

export default function ProjectCasePage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const relatedAchievements = ACHIEVEMENTS.filter((a) =>
    project.relatedAchievementIds.includes(a.id)
  );

  return (
    <section className="py-14 sm:py-20">
      <Container className="max-w-3xl">
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary"
        >
          <ArrowLeft size={14} /> Все проекты
        </Link>

        <SectionHeading eyebrow={project.tagline} title={project.title} />

        <p className="text-[15px] leading-relaxed text-text-secondary">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <Badge key={s}>{s}</Badge>
          ))}
        </div>

        <Card className="mt-8 p-6">
          <h3 className="font-display text-sm font-semibold text-text-primary">
            Архитектура
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            {project.architecture}
          </p>
        </Card>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles("secondary", "sm")}
            >
              <Github size={14} /> GitHub
            </a>
          ) : (
            <span className={buttonStyles("secondary", "sm", "opacity-50")}>
              <Github size={14} /> Репозиторий скоро
            </span>
          )}
          {project.docsUrl && (
            <a
              href={project.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles("ghost", "sm")}
            >
              <FileText size={14} /> Документация
            </a>
          )}
        </div>

        {relatedAchievements.length > 0 && (
          <div className="mt-12">
            <h3 className="font-display text-base font-semibold text-text-primary">
              Связанные достижения
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {relatedAchievements.map((a) => (
                <Card key={a.id} className="p-4">
                  <p className="text-sm font-medium text-text-primary">{a.title}</p>
                  <p className="mt-1 text-xs text-text-tertiary">{a.organization}</p>
                </Card>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
