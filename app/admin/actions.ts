"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { sendEmail, isEmailConfigured } from "@/integrations/resend/send";
import {
  checkAdminPassword,
  createSessionToken,
  hashSignInCode,
  isAuthConfigured,
  isEmailSignInConfigured,
  newSignInCode,
  signInCodeMatches,
} from "@/lib/auth";
import {
  countSignInCodeAttempt,
  countSignInRequestsSince,
  deleteSignInCodesFor,
  findAdminAccountByEmail,
  latestSignInCode,
  logSignInRequest,
  recordActivity,
  saveSignInCode,
} from "@/lib/data/store";
import { hostsConfigured } from "@/lib/hosts";
import { SESSION_COOKIE, SESSION_MAX_AGE_SECONDS } from "@/lib/session-cookie";
import { site } from "@/lib/site";
import { adminRedirectPath } from "@/lib/urls";

export type LoginState = { error: string | null };

export type CodeState = {
  step: "email" | "code";
  email: string;
  error: string | null;
  notice: string | null;
};

const CODE_MINUTES = 10;
const MAX_ATTEMPTS = 5;
/** Codes per email per 15 minutes, and per hour for the whole site. */
const PER_EMAIL = 3;
const PER_SITE_HOURLY = 30;

async function startSession(accountId?: string) {
  (await cookies()).set(SESSION_COOKIE, createSessionToken(SESSION_MAX_AGE_SECONDS, accountId), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production" || hostsConfigured(),
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

/** Emergency sign-in with the shared ADMIN_PASSWORD. */
export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!isAuthConfigured()) {
    return { error: "The emergency password is not set up. Set ADMIN_PASSWORD and SESSION_SECRET." };
  }

  const password = String(formData.get("password") ?? "");
  if (!checkAdminPassword(password)) {
    return { error: "Incorrect password." };
  }

  await startSession();
  await recordActivity("Signed in with the emergency password", "sign-in", "Shared password");
  redirect(adminRedirectPath("/admin"));
}

function codeEmail(name: string, code: string) {
  const text = [
    `Hello ${name},`,
    "",
    `Your ${site.shortName} admin sign-in code is ${code}.`,
    `It works once and expires in ${CODE_MINUTES} minutes.`,
    "",
    "If you did not try to sign in, ignore this email; nobody can sign in without the code.",
  ].join("\n");
  const html = `<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;font-size:15px;line-height:1.5;color:#0f172a">
<p>Hello ${escapeHtml(name)},</p>
<p>Your ${escapeHtml(site.shortName)} admin sign-in code is:</p>
<p style="font-size:28px;font-weight:700;letter-spacing:6px;margin:16px 0">${code}</p>
<p>It works once and expires in ${CODE_MINUTES} minutes.</p>
<p style="color:#64748b;font-size:13px">If you did not try to sign in, ignore this email; nobody can sign in without the code.</p>
</div>`;
  return { subject: `${code} is your ${site.shortName} admin sign-in code`, text, html };
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

const sentNotice = (email: string) =>
  `If ${email} belongs to an active administrator, a 6-digit code is on its way. It expires in ${CODE_MINUTES} minutes.`;

/** The email-code form: `intent` is "send" (step 1), "verify" (step 2) or "restart". */
export async function emailCodeSignIn(prev: CodeState, formData: FormData): Promise<CodeState> {
  const intent = String(formData.get("intent") ?? "send");
  if (intent === "restart") return { step: "email", email: prev.email, error: null, notice: null };
  return intent === "verify" ? verifySignInCode(prev, formData) : requestSignInCode(prev, formData);
}

/** Step 1: email a one-time code to an active administrator. */
async function requestSignInCode(_prev: CodeState, formData: FormData): Promise<CodeState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const fail = (error: string): CodeState => ({ step: "email", email, error, notice: null });

  if (!isEmailSignInConfigured()) return fail("Email sign-in is not set up yet. Use the emergency password.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Enter a valid email address.");

  try {
    const now = Date.now();
    const recent = await countSignInRequestsSince(email, new Date(now - 15 * 60 * 1000));
    const siteWide = await countSignInRequestsSince("*", new Date(now - 60 * 60 * 1000));
    if (recent >= PER_EMAIL || siteWide >= PER_SITE_HOURLY) {
      return fail("Too many codes were requested. Wait 15 minutes, then try again.");
    }
    await logSignInRequest(email);

    const account = await findAdminAccountByEmail(email);
    // The same answer whether or not the email is an admin, so the form does not reveal who is.
    if (!account || account.status !== "active") {
      return { step: "code", email, error: null, notice: sentNotice(email) };
    }

    const code = newSignInCode();
    await saveSignInCode({
      id: crypto.randomUUID(),
      email,
      accountId: account.id,
      codeHash: hashSignInCode(email, code),
      createdAt: new Date(now),
      expiresAt: new Date(now + CODE_MINUTES * 60 * 1000),
      attempts: 0,
    });

    if (isEmailConfigured()) {
      await sendEmail({ to: email, ...codeEmail(account.name, code) });
    } else {
      // Development only (isEmailSignInConfigured requires Resend in production).
      console.info(`[admin sign-in] Code for ${email}: ${code}`);
    }
    return { step: "code", email, error: null, notice: sentNotice(email) };
  } catch (error) {
    console.error("[admin sign-in] Could not send a code", error);
    return fail("The code could not be sent. Try again, or use the emergency password.");
  }
}

/** Step 2: check the code and start a session for that administrator. */
async function verifySignInCode(_prev: CodeState, formData: FormData): Promise<CodeState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const code = String(formData.get("code") ?? "").replace(/\D/g, "");
  const fail = (error: string, step: CodeState["step"] = "code"): CodeState => ({
    step,
    email,
    error,
    notice: step === "code" ? `Enter the code sent to ${email}.` : null,
  });

  if (!isEmailSignInConfigured()) return fail("Email sign-in is not set up yet. Use the emergency password.", "email");
  if (code.length !== 6) return fail("Enter the 6-digit code from the email.");

  let account: Awaited<ReturnType<typeof findAdminAccountByEmail>>;
  try {
    const saved = await latestSignInCode(email);
    if (!saved || new Date(saved.expiresAt).getTime() < Date.now()) {
      return fail("That code has expired. Ask for a new one.", "email");
    }
    if (saved.attempts >= MAX_ATTEMPTS) {
      await deleteSignInCodesFor(email);
      return fail("Too many wrong codes. Ask for a new one.", "email");
    }
    if (!signInCodeMatches(email, code, saved.codeHash)) {
      await countSignInCodeAttempt(saved.id);
      const left = MAX_ATTEMPTS - saved.attempts - 1;
      return fail(left > 0 ? `That code is not right. ${left} ${left === 1 ? "try" : "tries"} left.` : "Too many wrong codes. Ask for a new one.", left > 0 ? "code" : "email");
    }
    await deleteSignInCodesFor(email);

    account = await findAdminAccountByEmail(email);
    if (!account || account.status !== "active" || account.id !== saved.accountId) {
      return fail("This administrator account is not active.", "email");
    }
  } catch (error) {
    console.error("[admin sign-in] Could not check a code", error);
    return fail("Sign-in failed. Try again.");
  }

  await startSession(account.id);
  await recordActivity("Signed in with an email code", "sign-in", account.name);
  redirect(adminRedirectPath("/admin"));
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect(adminRedirectPath("/admin/login"));
}
