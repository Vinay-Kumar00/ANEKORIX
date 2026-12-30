import Link from "next/link";
import { db } from "@/lib/supabase";
import { departments } from "@/lib/site";

export default async function Team({ searchParams }: { searchParams: Promise<{ q?: string; d?: string }> }) {
  const { q, d } = await searchParams;
  let query = (await db()).from("employees").select("*").eq("active", true).order("featured", { ascending: false }).order("full_name");
  if (q) query = query.ilike("full_name", `%${q}%`);
  if (d) query = query.eq("department", d);
  const { data, error } = await query;
  return (<section className="wrap py-12"><h2>Our team</h2>
    <form className="flex flex-wrap gap-3 mb-6">
      <input className="field !w-auto" name="q" defaultValue={q} placeholder="Search by name" />
      <select className="field !w-auto" name="d" defaultValue={d} aria-label="Department"><option value="">All departments</option>{departments.map((x) => <option key={x}>{x}</option>)}</select>
      <button className="btn">Search</button>
    </form>
    {error ? <p>The team list couldn’t load. Refresh to try again.</p> : !data?.length && <p className="muted">No team members found.</p>}
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{data?.map((e) => (
      <Link key={e.id} href={`/team/${e.id}`} className="card">
        {e.photo_url && <img src={e.photo_url} alt={e.full_name} className="w-24 h-24 rounded-full object-cover mb-3" />}
        <h3 className="text-xl">{e.full_name}</h3><p className="text-[#d6b46a]">{e.job_title}, {e.department}</p><p className="muted">{e.intro}</p>
      </Link>))}</div>
  </section>);
}
