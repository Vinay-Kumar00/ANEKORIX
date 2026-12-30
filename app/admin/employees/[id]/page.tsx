import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/supabase";
import { departments } from "@/lib/site";
import { saveEmployee } from "../../actions";

const errors: Record<string, string> = { fields: "Name and job title are required, and links must start with https://", photo: "Use a JPG, PNG or WebP under 2 MB.", save: "Not everything was saved. Please try again." };
export default async function Edit({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> }) {
  const { id } = await params; const { error } = await searchParams;
  const s = await requireAdmin();
  let e: any = { active: true }, p: any = {};
  if (id !== "new") {
    e = (await s.from("employees").select("*").eq("id", id).maybeSingle()).data;
    if (!e) notFound();
    p = (await s.from("employee_private").select("*").eq("employee_id", id).maybeSingle()).data ?? {};
  }
  const input = (name: string, label: string, value?: string, type = "text") => <label>{label}<input className="field" name={name} type={type} defaultValue={value ?? ""} /></label>;
  return (<form action={saveEmployee.bind(null, id)} className="wrap !max-w-2xl py-12 grid gap-3">
    <h2>{id === "new" ? "Add employee" : "Edit employee"}</h2>
    {error && <p role="alert" className="card">{errors[error]}</p>}
    {input("full_name", "Full name", e.full_name)}{input("job_title", "Job title", e.job_title)}
    <label>Department<select className="field" name="department" defaultValue={e.department}>{departments.map((d) => <option key={d}>{d}</option>)}</select></label>
    {["intro","bio","skills","technologies","experience","education"].map((k) => <label key={k} className="capitalize">{k}<textarea className="field" name={k} defaultValue={e[k] ?? ""} /></label>)}
    {["linkedin","github","portfolio"].map((k) => <div key={k} className="capitalize">{input(k, k, e[k], "url")}</div>)}
    {input("email", "Email (private)", p.email, "email")}{input("joining_date", "Joining date (private)", p.joining_date, "date")}
    <label>Photo<input className="field" type="file" name="photo" accept="image/jpeg,image/png,image/webp" /></label>
    <label><input type="checkbox" name="active" defaultChecked={e.active} /> Active</label>
    <label><input type="checkbox" name="featured" defaultChecked={e.featured} /> Featured</label>
    <button className="btn">Save employee</button>
  </form>);
}
