import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { SESSION_COOKIE } from "./session-cookie";
import { adminLoginHref } from "./urls";

/*
 * Temporary single-admin auth: one shared password and an HMAC-signed, expiring cookie.
 * Replace with per-user accounts once the auth provider is chosen; keep `requireAdmin`
 * as the single entry point so callers don't change.
 */

export type AdminSession = { role: "admin"; expiresAt: number };

function secret() {
  const value = process.env.SESSION_SECRET;
  if (!value || value.length < 32) return null;
  return value;
}

function sign(payload: string, key: string) {
  return createHmac("sha256", key).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const digestA = createHash("sha256").update(a).digest();
  const digestB = createHash("sha256").update(b).digest();
  return timingSafeEqual(digestA, digestB);
}

export function isAuthConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && secret());
}

export function checkAdminPassword(password: string) {
  const expected = process.env.ADMIN_PASSWORD;
  return Boolean(expected && secret() && safeEqual(password, expected));
}

export function createSessionToken(maxAgeSeconds: number) {
  const key = secret();
  if (!key) throw new Error("SESSION_SECRET must be set (32+ characters).");
  const expiresAt = String(Date.now() + maxAgeSeconds * 1000);
  return `${expiresAt}.${sign(expiresAt, key)}`;
}

function verifySessionToken(token: string): AdminSession | null {
  const key = secret();
  const [expiresAt, signature] = token.split(".");
  if (!key || !expiresAt || !signature) return null;
  if (!safeEqual(signature, sign(expiresAt, key))) return null;
  const expires = Number(expiresAt);
  if (!Number.isFinite(expires) || expires < Date.now()) return null;
  return { role: "admin", expiresAt: expires };
}

export async function getAdminSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  // The expiry check reads the clock, so it must run for a real request, not while prerendering.
  await connection();
  return verifySessionToken(token);
}

/** Call at the top of every admin page, data getter, and Server Action. */
export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) redirect(adminLoginHref());
  return session;
}
