import { db } from "./supabase";
export const fields = [["name","Company name"],["tagline","Tagline"],["heading","Home heading"],["subheading","Home subheading"],["about","About us"],["email","Business email"],["phone","Phone"],["address","Address"]] as const;
export async function getContent() {
  const s = await db();
  const [a, b] = await Promise.all([
    s.from("settings").select("*").maybeSingle(),
    s.from("items").select("*").order("created_at"),
  ]);
  const site: Record<string, string> = a.data ?? {};
  const items = b.data ?? [];
  return { site, services: items.filter((i) => i.kind === "service"), projects: items.filter((i) => i.kind === "project") };
}
