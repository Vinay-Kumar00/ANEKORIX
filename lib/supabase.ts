import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function db() {
  const store = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list: { name: string; value: string; options: CookieOptions }[]) => { try { list.forEach((c) => store.set(c.name, c.value, c.options)); } catch {} },
    },
  });
}
export async function requireAdmin() {
  const s = await db();
  const { data: { user } } = await s.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data } = await s.rpc("is_admin");
  if (!data) redirect("/admin/login?error=denied");
  return s;
}
