"use server";
import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/supabase";
import { fields } from "@/lib/content";

function done(failed: unknown): never {
  revalidatePath("/", "layout");
  redirect(`/admin/content?status=${failed ? "error" : "saved"}`);
}
export async function saveSettings(f: FormData) {
  const s = await requireAdmin();
  const row = Object.fromEntries(fields.map(([k]) => [k, String(f.get(k) ?? "").trim().slice(0, 3000)]));
  const { error } = await s.from("settings").update(row).eq("id", 1).select().single();
  done(error);
}
const item = z.object({
  kind: z.enum(["service", "project"]), title: z.string().trim().min(2).max(100),
  description: z.string().max(1000), link: z.string().trim().max(300).refine((v) => !v || v.startsWith("https://")),
});
export async function saveItem(id: string, f: FormData) {
  const s = await requireAdmin();
  const r = item.safeParse(Object.fromEntries(f));
  if (!r.success) done(true);
  const { error } = id === "new" ? await s.from("items").insert(r.data) : await s.from("items").update(r.data).eq("id", id);
  done(error);
}
export async function removeItem(id: string) {
  const s = await requireAdmin();
  const { error } = await s.from("items").delete().eq("id", id);
  done(error);
}
