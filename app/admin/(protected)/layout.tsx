import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Container } from "@/components/ui/section";
import { LogoutButton } from "@/components/admin/logout-button";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "admin@example.com";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  // На /admin/login сессии ещё нет — этот layout оборачивает и её,
  // поэтому редиректим только если запрошен не сам /login (middleware
  // уже подстраховывает остальные маршруты, это — вторая линия защиты).
  if (!user || user.email !== ADMIN_EMAIL) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-surface/40">
      <div className="border-b border-border bg-bg">
        <Container className="flex h-14 items-center justify-between">
          <Link href="/admin" className="font-display text-sm font-semibold text-text-primary">
            Админ-панель · Достижения
          </Link>
          <LogoutButton />
        </Container>
      </div>
      <Container className="py-10">{children}</Container>
    </div>
  );
}
