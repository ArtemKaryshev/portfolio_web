import Link from "next/link";
import { Plus, Pencil, Archive, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { archiveAchievement, deleteAchievement } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const supabase = createClient();
  const { data: achievements, error } = await supabase
    .from("achievements")
    .select("*")
    .order("date", { ascending: false });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-semibold text-text-primary">
            Достижения
          </h1>
          <p className="text-sm text-text-secondary">
            {achievements?.length ?? 0} записей в базе
          </p>
        </div>
        <Link href="/admin/achievements/new" className={buttonStyles("primary", "md")}>
          <Plus size={15} /> Добавить достижение
        </Link>
      </div>

      {error && (
        <Card className="p-6 text-sm text-danger">
          Не удалось загрузить данные: {error.message}. Проверьте, что схема
          применена (supabase/schema.sql) и переменные окружения заданы в .env.local.
        </Card>
      )}

      <div className="space-y-3">
        {achievements?.map((a) => (
          <Card key={a.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="min-w-0 flex-1">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <Badge>{a.category}</Badge>
                {a.show_on_home && <Badge>На главной</Badge>}
                {a.archived && <Badge>В архиве</Badge>}
              </div>
              <p className="truncate text-sm font-medium text-text-primary">{a.title}</p>
              <p className="truncate text-xs text-text-tertiary">
                {a.organization} {a.date ? `· ${a.date}` : ""}
              </p>
            </div>
            <div className="flex flex-none items-center gap-2">
              <Link
                href={`/admin/achievements/${a.id}/edit`}
                className={buttonStyles("secondary", "sm")}
              >
                <Pencil size={13} /> Редактировать
              </Link>
              <form action={archiveAchievement.bind(null, a.id)}>
                <button type="submit" className={buttonStyles("ghost", "sm")}>
                  <Archive size={13} /> Архив
                </button>
              </form>
              <form action={deleteAchievement.bind(null, a.id)}>
                <button
                  type="submit"
                  className={buttonStyles("ghost", "sm", "text-danger")}
                >
                  <Trash2 size={13} /> Удалить
                </button>
              </form>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
