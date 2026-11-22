"use server";
import { redirect } from "next/navigation";
import { createSession, passwordMatches } from "@/lib/auth";

export async function login(formData: FormData) {
  const ok = passwordMatches(String(formData.get("password") ?? ""));
  if (!ok) { await new Promise((r) => setTimeout(r, 700)); redirect("/login?error=1"); }
  await createSession();
  redirect("/admin");
}
