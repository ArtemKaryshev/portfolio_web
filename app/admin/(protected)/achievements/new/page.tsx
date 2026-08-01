import { AchievementForm } from "@/components/admin/achievement-form";
import { createAchievement } from "../actions";

export default function NewAchievementPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 font-display text-xl font-semibold text-text-primary">
        Новое достижение
      </h1>
      <AchievementForm action={createAchievement} submitLabel="Создать" />
    </div>
  );
}
