"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { adminNav } from "@/lib/site";
import { internalAdminPath, toAdminHref } from "@/lib/urls";

const leafLabels: Record<string, string> = { new: "New", preview: "Preview" };

/** "Admin › Gallery › Album" from the current path. */
function useCrumbs() {
  const path = internalAdminPath(usePathname());
  const parts = path.split("/").filter(Boolean).slice(1);
  const crumbs: { label: string; href?: string }[] = [{ label: "Admin", href: "/admin" }];
  if (!parts.length) return [{ label: "Overview" }];
  const section = adminNav.find((link) => link.href === `/admin/${parts[0]}`);
  crumbs.push({ label: section?.label ?? parts[0], href: parts.length > 1 ? `/admin/${parts[0]}` : undefined });
  if (parts.length > 1) {
    const leaf = parts[parts.length - 1];
    crumbs.push({ label: leafLabels[leaf] ?? (parts[0] === "gallery" ? "Album" : "Edit") });
  }
  return crumbs;
}

/**
 * After a save, the admin lands on the internal /admin/… address (see adminRedirectPath).
 * On the admin subdomain, show the short address instead, e.g. /news/<id> rather than /admin/news/<id>.
 */
function useShortAdminAddress(enabled: boolean) {
  const pathname = usePathname();
  useEffect(() => {
    if (!enabled) return;
    const { pathname: current, search, hash } = window.location;
    if (current !== "/admin" && !current.startsWith("/admin/")) return;
    const short = current.slice("/admin".length) || "/";
    window.history.replaceState(window.history.state, "", `${short}${search}${hash}`);
  }, [enabled, pathname]);
}

export function AdminShell({
  children,
  signedInAs,
  shortAddresses = false,
}: {
  children: React.ReactNode;
  signedInAs?: string;
  /** The admin has its own subdomain, where /news means /admin/news. */
  shortAddresses?: boolean;
}) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const crumbs = useCrumbs();
  useShortAdminAddress(shortAddresses);

  useEffect(() => {
    if (!mobileNavOpen) return;
    document.body.style.overflow = "hidden";
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileNavOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileNavOpen]);

  return (
    <div className="flex min-h-screen flex-1 bg-slate-50">
      {mobileNavOpen && (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-40 bg-slate-900/30 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      <div
        className={`fixed inset-y-0 left-0 z-50 w-[min(272px,86vw)] border-r border-slate-200 transition-transform duration-200 ease-out lg:hidden ${
          mobileNavOpen ? "translate-x-0" : "pointer-events-none -translate-x-full"
        }`}
        aria-hidden={!mobileNavOpen}
      >
        <AdminSidebar signedInAs={signedInAs} showClose onClose={() => setMobileNavOpen(false)} onNavigate={() => setMobileNavOpen(false)} />
      </div>

      <div className="hidden w-60 shrink-0 border-r border-slate-200 lg:block">
        <div className="sticky top-0 h-screen">
          <AdminSidebar signedInAs={signedInAs} />
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-sm sm:px-6">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            className="-ml-1 rounded-md p-1.5 text-slate-700 hover:bg-slate-100 lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobileNavOpen}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          </button>
          <nav aria-label="Breadcrumb" className="min-w-0">
            <ol className="flex min-w-0 items-center gap-2 text-sm">
              {crumbs.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`} className="flex min-w-0 items-center gap-2">
                  {index ? <span className="text-slate-300" aria-hidden>›</span> : null}
                  {crumb.href ? (
                    <Link href={toAdminHref(crumb.href)} className="truncate text-slate-500 hover:text-slate-900">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="truncate font-medium text-slate-900" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </header>
        <main className="mx-auto flex w-full max-w-6xl min-w-0 flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
