"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "admin@example.com";

async function requireAdmin() {
  const supabase = createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();
  if (!user || user.email !== ADMIN_EMAIL) {
    throw new Error("Не авторизован");
  }
  return supabase;
}

function parseListField(formData: FormData, key: string): string[] {
  const raw = String(formData.get(key) ?? "");
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

async function uploadIfPresent(
  supabase: ReturnType<typeof createClient>,
  formData: FormData,
  fieldName: "image_file" | "pdf_file"
): Promise<string | null> {
  const file = formData.get(fieldName);
  if (!(file instanceof File) || file.size === 0) return null;

  const ext = file.name.split(".").pop();
  const path = `${fieldName === "image_file" ? "images" : "pdfs"}/${crypto.randomUUID()}.${ext}`;

  const { error } = await supabase.storage
    .from("achievement-media")
    .upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw new Error(error.message);

  const { data } = supabase.storage.from("achievement-media").getPublicUrl(path);
  return data.publicUrl;
}

async function achievementPayload(
  supabase: ReturnType<typeof createClient>,
  formData: FormData
) {
  const uploadedImage = await uploadIfPresent(supabase, formData, "image_file");
  const uploadedPdf = await uploadIfPresent(supabase, formData, "pdf_file");

  return {
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    organization: String(formData.get("organization") ?? ""),
    category: String(formData.get("category") ?? ""),
    subcategory: String(formData.get("subcategory") ?? ""),
    date: String(formData.get("date") ?? "") || null,
    location: String(formData.get("location") ?? "") || null,
    importance_level: Number(formData.get("importance_level") ?? 3),
    link: String(formData.get("link") ?? "") || null,
    image_url: uploadedImage ?? String(formData.get("image_url") ?? "") || null,
    pdf_url: uploadedPdf ?? String(formData.get("pdf_url") ?? "") || null,
    tags: parseListField(formData, "tags"),
    skills: parseListField(formData, "skills"),
    related_project: String(formData.get("related_project") ?? "") || null,
    show_on_home: formData.get("show_on_home") === "on"
  };
}

export async function createAchievement(formData: FormData) {
  const supabase = await requireAdmin();
  const payload = await achievementPayload(supabase, formData);

  const { error } = await supabase.from("achievements").insert(payload);
  if (error) throw new Error(error.message);

  revalidatePath("/admin");
  revalidatePath("/achievements");
  redirect("/admin");
}

export async function updateAchievement(id: string, formData: FormData) {
  const supabase = await requireAdmin();
  const payload = await achievementPayload(supabase, formData);

  const { error } = await supabase.from("achievements").update(payload).eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin");
  revalidatePath("/achievements");
  redirect("/admin");
}

export async function archiveAchievement(id: string) {
  const supabase = await requireAdmin();
  const { error } = await supabase
    .from("achievements")
    .update({ archived: true })
    .eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin");
  revalidatePath("/achievements");
}

export async function deleteAchievement(id: string) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from("achievements").delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin");
  revalidatePath("/achievements");
}
