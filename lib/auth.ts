import "server-only";
import { createHash, createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { isEmailConfigured } from "@/integrations/resend/send";
import { isMongoConfigured } from "@/integrations/mongodb/client";
import { getAdminAccountById } from "@/lib/data/store";
import type { AdminRole } from "@/lib/types";
import { SESSION_COOKIE } from "./session-cookie";
import { adminRedirectPath } from "./urls";

/*
 * Admin sign-in. Each administrator signs in with a one-time code emailed to
 * the address on their account (see app/admin/actions.ts). The shared
 * ADMIN_PASSWORD still works as an emergency way in; changes made with it
 * are logged as "Shared password".
 *
 * The cookie holds who signed in and when it expires, signed with
 * SESSION_SECRET: `<accountId or "shared">.<expiresAt>.<signature>`.
 * Accounts are re-read on every request, so deactivating one ends its access
 * at once.
 */

const SHARED = "shared";

export type AdminSession =
  | { kind: "account"; accountId: string; name: string; email: string; role: AdminRole; expiresAt: number }
  | { kind: "shared"; name: "Shared password"; role: "super"; expiresAt: number };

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

/** The shared emergency password is set up. */
export function isAuthConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && secret());
}

/**
 * Codes can be emailed: Resend, the database and the session key are set.
 * In development, with no Resend key, codes are printed in the server log instead.
 */
export function isEmailSignInConfigured() {
  const canSend = isEmailConfigured() || process.env.NODE_ENV !== "production";
  return Boolean(canSend && secret() && isMongoConfigured());
}

export function checkAdminPassword(password: string) {
  const expected = process.env.ADMIN_PASSWORD;
  return Boolean(expected && secret() && safeEqual(password, expected));
}

/** A signed cookie value for an account, or for the shared password. */
export function createSessionToken(maxAgeSeconds: number, accountId: string = SHARED) {
  const key = secret();
  if (!key) throw new Error("SESSION_SECRET must be set (32+ characters).");
  const payload = `${accountId}.${Date.now() + maxAgeSeconds * 1000}`;
  return `${payload}.${sign(payload, key)}`;
}

function readSessionToken(token: string) {
  const key = secret();
  const [who, expiresAt, signature] = token.split(".");
  if (!key || !who || !expiresAt || !signature) return null;
  if (!safeEqual(signature, sign(`${who}.${expiresAt}`, key))) return null;
  const expires = Number(expiresAt);
  if (!Number.isFinite(expires) || expires < Date.now()) return null;
  return { who, expiresAt: expires };
}

/** Six digits, from a secure random source. */
export function newSignInCode() {
  return String(randomInt(0, 1_000_000)).padStart(6, "0");
}

/** Codes are stored only as a keyed hash tied to the email. */
export function hashSignInCode(email: string, code: string) {
  const key = secret();
  if (!key) throw new Error("SESSION_SECRET must be set (32+ characters).");
  return sign(`sign-in-code:${email}:${code}`, key);
}

export function signInCodeMatches(email: string, code: string, codeHash: string) {
  return safeEqual(hashSignInCode(email, code), codeHash);
}

export const getAdminSession = cache(async (): Promise<AdminSession | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  // The expiry check reads the clock, so it must run for a real request, not while prerendering.
  await connection();
  const read = readSessionToken(token);
  if (!read) return null;
  if (read.who === SHARED) {
    return isAuthConfigured() ? { kind: "shared", name: "Shared password", role: "super", expiresAt: read.expiresAt } : null;
  }
  const account = await getAdminAccountById(read.who).catch(() => null);
  if (!account || account.status !== "active") return null;
  return {
    kind: "account",
    accountId: account.id,
    name: account.name,
    email: account.email,
    role: account.role,
    expiresAt: read.expiresAt,
  };
});

/** Call at the top of every admin page, data getter, and Server Action. */
export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) redirect(adminRedirectPath("/admin/login"));
  return session;
}

/** For pages and actions only super admins (or the shared password) may use. */
export async function requireSuperAdmin() {
  const session = await requireAdmin();
  if (session.role !== "super") redirect(adminRedirectPath("/admin?denied=1"));
  return session;
}

/** The name the activity log shows for the current change. */
export async function currentAdminLabel() {
  try {
    return (await getAdminSession())?.name ?? undefined;
  } catch {
    return undefined;
  }
}
