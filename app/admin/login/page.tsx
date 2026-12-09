import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { toPublicHref } from "@/lib/urls";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false } };

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen flex-1 items-center justify-center bg-[#e8ecf3] px-6 py-16">
      <div className="w-full max-w-sm rounded-[28px] bg-white p-8 shadow-[0_8px_40px_-12px_rgba(15,23,42,0.08)]">
        <Logo href={toPublicHref("/")} />
        <p className="mt-8 text-xs font-medium uppercase tracking-wide text-slate-500">Admin</p>
        <h1 className="mt-2 text-xl font-semibold text-slate-900">Sign in</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">For authorised MSA content managers only.</p>
        <div className="mt-6">
          <LoginForm />
        </div>
        <Link href={toPublicHref("/")} className="mt-8 block text-center text-xs text-slate-500 hover:text-slate-900 hover:underline">
          Back to website
        </Link>
      </div>
    </main>
  );
}
