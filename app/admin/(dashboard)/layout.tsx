import type { Metadata } from "next";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { Logo } from "@/components/ui/logo";
import { requireAdmin } from "@/lib/auth";
import { adminNav, site } from "@/lib/site";
import { logout } from "../actions";

export const metadata: Metadata = {
  title: { default: "Admin", template: `%s | Admin | ${site.shortName}` },
  robots: { index: false },
};

export const instant = false;

async function AdminGate({ children }: { children: ReactNode }) {
  await requireAdmin();
  return children;
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-1 flex-col bg-white md:flex-row">
      <aside className="bg-white md:w-64 md:rounded-none">
        <div className="flex items-center justify-between p-5 md:block">
          <Logo href="/admin" />
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground md:mt-2 md:block">
            View website
          </Link>
        </div>
        <nav aria-label="Admin" className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:pb-0">
          {adminNav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-full px-3 py-2 text-sm hover:bg-muted"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <form action={logout} className="px-5 pb-5 md:pt-6">
          <button type="submit" className="text-sm text-muted-foreground hover:text-foreground">
            Sign out
          </button>
        </form>
      </aside>
      <main className="flex-1 p-5 sm:p-10">
        <Suspense fallback={<p className="text-sm text-muted-foreground">Checking access…</p>}>
          <AdminGate>{children}</AdminGate>
        </Suspense>
      </main>
    </div>
  );
}
