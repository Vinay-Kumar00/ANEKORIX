"use server";
import { z } from "zod";
import { redirect } from "next/navigation";
import { db } from "@/lib/supabase";

const opt = z.string().trim().max(60);
const schema = z.object({
  name: z.string().trim().min(2).max(100), email: z.string().email().max(200),
  phone: z.string().max(30), company: z.string().max(100), service: opt, budget: opt,
  message: z.string().trim().min(10).max(3000),
});
export async function sendInquiry(form: FormData) {
  if (form.get("website")) redirect("/?sent=1#contact"); // honeypot
  const r = schema.safeParse(Object.fromEntries(form));
  if (!r.success) redirect("/?sent=invalid#contact");
  const v = Object.fromEntries(Object.entries(r.data).map(([k, val]) => ["p_" + k, val]));
  const { error } = await (await db()).rpc("submit_inquiry", v);
  redirect(error ? "/?sent=error#contact" : "/?sent=1#contact");
}
