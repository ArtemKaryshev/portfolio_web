import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";

// Используется в Server Components, Server Actions и Route Handlers.
// В Server Components запись cookies невозможна — try/catch ниже это
// учитывает (сессия там уже читается через middleware).
export function createClient() {
  const cookieStore = cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        set(name: string, value: string, options: CookieOptions) {
          try {
            cookieStore.set({ name, value, ...options });
          } catch {
            // вызвано из Server Component — middleware обновит сессию
          }
        },
        remove(name: string, options: CookieOptions) {
          try {
            cookieStore.set({ name, value: "", ...options });
          } catch {
            // вызвано из Server Component — middleware обновит сессию
          }
        }
      }
    }
  );
}

// Клиент с service-role ключом — ТОЛЬКО для доверенных серверных скриптов
// (например, scripts/seed.mjs). Никогда не импортировать в код, который
// попадает в браузерный бандл.
export function createServiceRoleClient() {
  const { createClient: createSupabaseClient } = require("@supabase/supabase-js");
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );
}
