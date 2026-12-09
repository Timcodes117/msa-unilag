"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { checkAdminPassword, createSessionToken, isAuthConfigured } from "@/lib/auth";
import { SESSION_COOKIE, SESSION_MAX_AGE_SECONDS } from "@/lib/session-cookie";
import { hostsConfigured } from "@/lib/hosts";
import { adminHomeHref, adminLoginHref } from "@/lib/urls";

export type LoginState = { error: string | null };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!isAuthConfigured()) {
    return { error: "Admin sign-in is not configured. Set ADMIN_PASSWORD and SESSION_SECRET." };
  }

  const password = String(formData.get("password") ?? "");
  if (!checkAdminPassword(password)) {
    return { error: "Incorrect password." };
  }

  (await cookies()).set(SESSION_COOKIE, createSessionToken(SESSION_MAX_AGE_SECONDS), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production" || hostsConfigured(),
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
  redirect(adminHomeHref());
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect(adminLoginHref());
}
