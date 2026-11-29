import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false } };

export default function AdminLoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-white px-4 py-20">
      <div className="w-full max-w-sm rounded-[1.75rem] bg-white p-8 shadow-card">
        <Logo />
        <h1 className="mt-6 text-2xl font-semibold tracking-tight">Admin sign in</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          For authorised MSA content managers only.
        </p>
        <div className="mt-6">
          <LoginForm />
        </div>
        <Link href="/" className="mt-6 block text-center text-sm text-muted-foreground hover:text-foreground">
          Back to the website
        </Link>
      </div>
    </main>
  );
}
