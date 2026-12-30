"use server";
import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db, requireAdmin } from "@/lib/supabase";
import { departments } from "@/lib/site";

export async function login(f: FormData) {
  const { error } = await (await db()).auth.signInWithPassword({ email: String(f.get("email")), password: String(f.get("password")) });
  redirect(error ? "/admin/login?error=bad" : "/admin");
}
export async function logout() { await (await db()).auth.signOut(); redirect("/admin/login"); }

const text = z.string().trim().max(3000);
const link = z.string().trim().max(300).refine((v) => !v || v.startsWith("https://"));
const schema = z.object({
  full_name: text.min(2), job_title: text.min(2), department: z.string().refine((v) => departments.includes(v)),
  intro: text, bio: text, skills: text, technologies: text, experience: text, education: text,
  linkedin: link, github: link, portfolio: link,
});
const kinds: Record<string, string> = { "image/jpeg": "ffd8ff", "image/png": "89504e47", "image/webp": "52494646" };

export async function saveEmployee(id: string, f: FormData) {
  const s = await requireAdmin();
  const back = `/admin/employees/${id}?error=`;
  const r = schema.safeParse(Object.fromEntries(f));
  if (!r.success) redirect(back + "fields");
  const row: Record<string, unknown> = { ...r.data, active: f.has("active"), featured: f.has("featured") };
  const photo = f.get("photo") as File;
  if (photo?.size) {
    const head = Buffer.from(await photo.slice(0, 4).arrayBuffer()).toString("hex");
    if (photo.size > 2097152 || !kinds[photo.type] || !head.startsWith(kinds[photo.type])) redirect(back + "photo");
    const path = `${crypto.randomUUID()}.${photo.type.split("/")[1]}`;
    const up = await s.storage.from("photos").upload(path, photo, { contentType: photo.type });
    if (up.error) redirect(back + "photo");
    row.photo_url = s.storage.from("photos").getPublicUrl(path).data.publicUrl;
  }
  const res = id === "new" ? await s.from("employees").insert(row).select("id").single()
    : await s.from("employees").update(row).eq("id", id).select("id").single();
  if (res.error) redirect(back + "save");
  const p = await s.from("employee_private").upsert({ employee_id: res.data.id, email: f.get("email") || null, joining_date: f.get("joining_date") || null });
  if (p.error) redirect(`/admin/employees/${res.data.id}?error=save`);
  revalidatePath("/team");
  redirect("/admin");
}
export async function remove(table: "employees" | "inquiries", id: string) {
  const s = await requireAdmin();
  if (!["employees", "inquiries"].includes(table)) return;
  const { error } = await s.from(table).delete().eq("id", id);
  if (error) throw new Error("Delete failed");
  revalidatePath("/admin"); revalidatePath("/team");
}
