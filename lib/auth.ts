import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "node:crypto";

const COOKIE = "admin_session";
const secret = () => new TextEncoder().encode(process.env.AUTH_SECRET ?? "");

export function passwordMatches(input: string) {
  const a = createHash("sha256").update(input).digest();
  const b = createHash("sha256").update(process.env.ADMIN_PASSWORD ?? "\u0000nope").digest();
  return timingSafeEqual(a, b);
}

export async function createSession() {
  const token = await new SignJWT({ role: "admin" }).setProtectedHeader({ alg: "HS256" }).setExpirationTime("7d").sign(secret());
  (await cookies()).set(COOKIE, token, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7, secure: process.env.NODE_ENV === "production" });
}
export async function destroySession() { (await cookies()).delete(COOKIE); }

export async function isAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token || !process.env.AUTH_SECRET) return false;
  try { await jwtVerify(token, secret()); return true; } catch { return false; }
}
export async function requireAdmin() { if (!(await isAdmin())) throw new Error("Unauthorized"); }
