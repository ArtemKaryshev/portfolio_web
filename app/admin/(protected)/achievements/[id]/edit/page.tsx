import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AchievementForm } from "@/components/admin/achievement-form";
import { updateAchievement } from "../../actions";

export default async function EditAchievementPage({
  params
}: {
  params: { id: string };
}) {
  const supabase = createClient();
  const { data: achievement } = await supabase
    .from("achievements")
    .select("*")
    .eq("id", params.id)
    .single();

  if (!achievement) notFound();

  const boundUpdate = updateAchievement.bind(null, params.id);

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 font-display text-xl font-semibold text-text-primary">
        Редактирование достижения
      </h1>
      <AchievementForm
        action={boundUpdate}
        initial={achievement}
        submitLabel="Сохранить изменения"
      />
    </div>
  );
}
