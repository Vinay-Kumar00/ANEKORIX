import Link from "next/link";
import { requireAdmin } from "@/lib/supabase";
import { fields, getContent } from "@/lib/content";
import Delete from "@/components/Delete";
import { saveSettings, saveItem, removeItem } from "./actions";

function ItemForm({ kind, item }: { kind: string; item?: any }) {
  return (<form action={saveItem.bind(null, item?.id ?? "new")} className="grid gap-2">
    <input type="hidden" name="kind" value={kind} />
    <input className="field" name="title" placeholder="Title" aria-label="Title" defaultValue={item?.title ?? ""} required minLength={2} />
    <textarea className="field" name="description" placeholder="Description" aria-label="Description" defaultValue={item?.description ?? ""} />
    <input className="field" name="link" type="url" placeholder="Link (https://, optional)" aria-label="Link" defaultValue={item?.link ?? ""} />
    <button className="btn">{item ? "Save changes" : `Add ${kind}`}</button>
  </form>);
}
export default async function Content({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requireAdmin();
  const { status } = await searchParams;
  const { site, services, projects } = await getContent();
  return (<div className="wrap !max-w-2xl py-12 grid gap-8">
    <Link className="underline" href="/admin">Back to dashboard</Link>
    {status && <p role="status" className="card">{status === "saved" ? "Saved." : "Not saved. Check the fields (links start with https://) and try again."}</p>}
    <form action={saveSettings} className="card grid gap-3"><h2>Company details</h2>
      {fields.map(([k, label]) => <label key={k}>{label}<textarea className="field" name={k} rows={k === "about" ? 5 : 1} defaultValue={site[k] ?? ""} /></label>)}
      <button className="btn">Save details</button></form>
    {([["service", services], ["project", projects]] as const).map(([kind, list]) => (
      <section key={kind} className="card grid gap-5"><h2 className="capitalize !mb-0">{kind}s</h2>
        {list.map((i) => <div key={i.id} className="grid gap-2 border-b border-[#252525] pb-4"><ItemForm kind={kind} item={i} /><Delete action={removeItem.bind(null, i.id)} /></div>)}
        <ItemForm kind={kind} /></section>))}
  </div>);
}
