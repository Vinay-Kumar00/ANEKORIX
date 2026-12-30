import { notFound } from "next/navigation";
import { db } from "@/lib/supabase";

export default async function Profile({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data: e } = await (await db()).from("employees").select("*").eq("id", id).eq("active", true).maybeSingle();
  if (!e) notFound();
  return (<article className="wrap py-12 max-w-2xl">
    {e.photo_url && <img src={e.photo_url} alt={e.full_name} className="w-40 h-40 rounded-full object-cover mb-4" />}
    <h2>{e.full_name}</h2><p className="text-[#d6b46a]">{e.job_title}, {e.department}</p>
    {["bio","skills","technologies","experience","education"].map((k) => e[k] && (
      <section key={k} className="mt-6"><h3 className="capitalize text-xl">{k}</h3><p className="muted whitespace-pre-line">{e[k]}</p></section>))}
    <p className="flex gap-4 mt-6">{["linkedin","github","portfolio"].map((k) => e[k] && <a key={k} className="capitalize underline" href={e[k]} rel="noopener noreferrer" target="_blank">{k}</a>)}</p>
  </article>);
}
