"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AdminSidebar } from "@/components/admin/admin-sidebar";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname]);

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
    <div className="flex min-h-screen flex-1 flex-col bg-[#e8ecf3] lg:flex-row lg:gap-6 lg:p-6">
      <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-slate-200/80 bg-[#e8ecf3]/95 px-4 py-3 backdrop-blur-sm lg:hidden">
        <button
          type="button"
          onClick={() => setMobileNavOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-slate-800 shadow-sm"
          aria-label="Open menu"
          aria-expanded={mobileNavOpen}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          </svg>
        </button>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">MSA Admin</p>
          <p className="text-sm font-bold text-slate-900">Panel</p>
        </div>
      </header>

      {mobileNavOpen && (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[2px] lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      <div
        className={`fixed inset-y-0 left-0 z-50 w-[min(288px,88vw)] p-3 transition-transform duration-300 ease-out lg:hidden ${
          mobileNavOpen ? "translate-x-0" : "pointer-events-none -translate-x-full"
        }`}
        aria-hidden={!mobileNavOpen}
      >
        <AdminSidebar
          showClose
          onClose={() => setMobileNavOpen(false)}
          onNavigate={() => setMobileNavOpen(false)}
          className="h-full overflow-y-auto rounded-l-2xl rounded-r-[28px] shadow-2xl"
        />
      </div>

      <div className="hidden w-[260px] shrink-0 lg:block">
        <div className="sticky top-6 h-[calc(100vh-3rem)]">
          <AdminSidebar className="h-full overflow-y-auto" />
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-6 p-4 sm:p-5 lg:p-0">{children}</div>
    </div>
  );
}
