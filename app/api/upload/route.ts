import { put } from "@vercel/blob";
import { isAdmin } from "@/lib/auth";

export const runtime = "nodejs";
const MAX = 4 * 1024 * 1024; // Vercel functions accept ~4.5 MB request bodies
const json = (body: object, status = 200) => Response.json(body, { status });

export async function POST(req: Request) {
  try {
    if (!(await isAdmin())) return json({ error: "Your session expired. Log in again." }, 401);
    if (!process.env.BLOB_READ_WRITE_TOKEN) return json({ error: "BLOB_READ_WRITE_TOKEN is not set. Add a Blob store to the Vercel project (or run vercel env pull)." }, 500);
    const file = (await req.formData()).get("file");
    if (!(file instanceof File)) return json({ error: "No file received." }, 400);
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) return json({ error: "Use a JPG, PNG or WebP image." }, 400);
    if (file.size > MAX) return json({ error: "The image is over 4 MB. Resize it and try again." }, 400);
    const blob = await put(`uploads/${file.name.replace(/[^\w.-]/g, "_")}`, file, { access: "public", addRandomSuffix: true });
    return json({ url: blob.url });
  } catch (e) {
    console.error("upload failed", e);
    return json({ error: `Upload failed: ${e instanceof Error ? e.message : "unknown error"}` }, 500);
  }
}
