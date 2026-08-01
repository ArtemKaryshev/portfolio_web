import Link from "next/link";
import { CheckCircle2, Circle } from "lucide-react";
import { SKILL_GROUPS, getSkillEvidence } from "@/lib/data/skills";
import { Card } from "@/components/ui/card";

export function SkillGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {SKILL_GROUPS.map((group) => (
        <Card key={group.id} className="p-6">
          <h3 className="font-display text-base font-semibold text-text-primary">
            {group.title}
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {group.skills.map((skill) => {
              const evidence = getSkillEvidence(skill);
              const confirmed = evidence.confirmedCount > 0;
              return (
                <Link
                  key={skill}
                  href={`/achievements?skill=${encodeURIComponent(skill)}`}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors ${
                    confirmed
                      ? "border-accent/30 bg-accent-soft text-accent"
                      : "border-border bg-surface text-text-tertiary"
                  }`}
                  title={
                    confirmed
                      ? `Подтверждено ${evidence.confirmedCount} достижением(-ями)`
                      : "В процессе изучения — пока без подтверждающего документа"
                  }
                >
                  {confirmed ? (
                    <CheckCircle2 size={12} />
                  ) : (
                    <Circle size={12} className="opacity-50" />
                  )}
                  {skill}
                </Link>
              );
            })}
          </div>
        </Card>
      ))}
    </div>
  );
}
