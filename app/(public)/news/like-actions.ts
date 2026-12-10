"use server";

import { createHash } from "node:crypto";
import { revalidateTag } from "next/cache";
import { cookies, headers } from "next/headers";
import { getAnnouncement } from "@/lib/data/public";
import { logNewsLike, setNewsLike } from "@/lib/data/store";

export type LikeResult = { liked: boolean; count: number } | { error: string };

/** An anonymous, random id for this browser, so it can like each notice once. No account needed. */
const VISITOR_COOKIE = "msa_visitor";
const YEAR_SECONDS = 60 * 60 * 24 * 365;
/** Likes and unlikes allowed from one connection in 10 minutes. */
const LIMIT = 60;

async function visitorId() {
  const jar = await cookies();
  const existing = jar.get(VISITOR_COOKIE)?.value;
  if (existing && /^[0-9a-f-]{36}$/.test(existing)) return existing;
  const id = crypto.randomUUID();
  jar.set(VISITOR_COOKIE, id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: YEAR_SECONDS,
  });
  return id;
}

/** The connection's address, hashed so no IP address is stored. */
async function connectionKey(fallback: string) {
  const list = await headers();
  const ip = list.get("x-forwarded-for")?.split(",")[0]?.trim() || list.get("x-real-ip") || fallback;
  return createHash("sha256").update(`likes:${ip}`).digest("base64url").slice(0, 22);
}

/** Like (liked: true) or unlike a notice. Repeating the same choice changes nothing. */
export async function likeNotice(slug: string, liked: boolean): Promise<LikeResult> {
  try {
    const post = await getAnnouncement(slug);
    if (!post) return { error: "This notice is no longer available." };

    const visitor = await visitorId();
    if ((await logNewsLike(await connectionKey(visitor))) > LIMIT) {
      return { error: "Too many likes from this connection. Try again in a few minutes." };
    }

    const count = await setNewsLike(slug, visitor, liked);
    // Other visitors see the new count on their next visit; this visitor sees it at once from the result.
    revalidateTag("likes", "max");
    return { liked, count };
  } catch (error) {
    console.error("[likes] Could not save a like", error);
    return { error: "Your like couldn’t be saved. Try again." };
  }
}
