import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { isAuthConfigured, isEmailSignInConfigured } from "@/lib/auth";
import { toPublicHref } from "@/lib/urls";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false } };

export default function AdminLoginPage() {
  const emailSignIn = isEmailSignInConfigured();
  return (
    <main className="flex min-h-screen flex-1 items-center justify-center bg-[#e8ecf3] px-6 py-16">
      <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-8">
        <Logo href={toPublicHref("/")} />
        <p className="mt-8 text-xs font-medium uppercase tracking-wide text-slate-500">Admin</p>
        <h1 className="mt-2 text-xl font-semibold text-slate-900">Sign in</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {emailSignIn
            ? "For authorised MSA administrators. Enter the email on your admin account and we will send you a code."
            : "For authorised MSA content managers only."}
        </p>
        <div className="mt-6">
          <LoginForm emailSignIn={emailSignIn} passwordSignIn={isAuthConfigured()} />
        </div>
        <Link href={toPublicHref("/")} className="mt-8 block text-center text-xs text-slate-500 hover:text-slate-900 hover:underline">
          Back to website
        </Link>
      </div>
    </main>
  );
}
