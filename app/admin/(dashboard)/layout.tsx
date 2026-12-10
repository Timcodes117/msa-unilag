import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdmin } from "@/lib/auth";
import { hostsConfigured } from "@/lib/hosts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: "Admin", template: `%s | Admin | ${site.shortName}` },
  robots: { index: false },
};

export const instant = false;

const roleLabel = { super: "Super Admin", content: "Content Admin", academic: "Academic Admin" } as const;

async function AdminGate({ children }: { children: ReactNode }) {
  const session = await requireAdmin();
  const signedInAs = session.kind === "shared" ? "the shared password" : `${session.name} · ${roleLabel[session.role]}`;
  return (
    <AdminShell signedInAs={signedInAs} shortAddresses={hostsConfigured()}>
      {children}
    </AdminShell>
  );
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<p className="p-6 text-sm text-slate-500">Checking access…</p>}>
      <AdminGate>{children}</AdminGate>
    </Suspense>
  );
}
