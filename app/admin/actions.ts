"use server";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { destroySession, requireAdmin } from "@/lib/auth";
import { saveKey } from "@/lib/db";
import { contentKeys, type ContentKey } from "@/lib/types";

export async function saveContent(key: ContentKey, value: unknown): Promise<{ ok: boolean; message: string }> {
  try {
    await requireAdmin();
    if (!contentKeys.includes(key)) return { ok: false, message: "Unknown section." };
    if (!process.env.DATABASE_URL) return { ok: false, message: "DATABASE_URL is not set. Add it in your environment variables." };
    await saveKey(key, value);
    updateTag("content");
    revalidatePath("/", "layout");
    return { ok: true, message: "Saved. The site is updated." };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : "Could not save." };
  }
}

export async function logout() {
  await destroySession();
  redirect("/login");
}
