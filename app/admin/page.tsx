import Link from "next/link";
import { requireAdmin } from "@/lib/supabase";
import Delete from "@/components/Delete";
import { logout, remove } from "./actions";

export default async function Admin() {
  const s = await requireAdmin();
  const [team, mail] = await Promise.all([
    s.from("employees").select("id,full_name,department,active").order("full_name"),
    s.from("inquiries").select("*").order("created_at", { ascending: false }).limit(100),
  ]);
  return (<div className="wrap py-12 grid gap-8">
    <div className="flex gap-3 flex-wrap items-center"><h2 className="!mb-0 mr-auto">Dashboard</h2>
      <Link className="btn ghost" href="/admin/content">Website content</Link><Link className="btn" href="/admin/employees/new">Add employee</Link><form action={logout}><button className="btn ghost">Log out</button></form></div>
    <section className="card"><h3>Employees ({team.data?.length ?? 0})</h3>
      {team.data?.map((e) => (<div key={e.id} className="flex flex-wrap gap-4 py-2 border-t border-[#252525]">
        <span className="mr-auto">{e.full_name}, {e.department}{!e.active && " (inactive)"}</span>
        <Link className="underline" href={`/admin/employees/${e.id}`}>Edit</Link><Delete action={remove.bind(null, "employees", e.id)} /></div>))}</section>
    <section className="card"><h3>Latest inquiries ({mail.data?.length ?? 0})</h3>
      {mail.data?.map((m) => (<div key={m.id} className="py-3 border-t border-[#252525] break-words">
        <p>{m.name}, {m.email} {m.phone}</p><p className="muted">{[m.company, m.service, m.budget].filter(Boolean).join(", ")}</p><p className="whitespace-pre-line">{m.message}</p>
        <Delete action={remove.bind(null, "inquiries", m.id)} /></div>))}</section>
  </div>);
}
