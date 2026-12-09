"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/app/admin/actions";
import { adminNav } from "@/lib/site";
import { internalAdminPath, toAdminHref, toPublicHref } from "@/lib/urls";

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const icons: Record<string, string> = {
  "/admin": "M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z",
  "/admin/news": "M5 5h14v14H5zM8 9h8M8 12h8M8 15h5",
  "/admin/comments": "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  "/admin/blog": "M6 4h9l3 3v13H6zM15 4v4h4",
  "/admin/events": "M7 3v3M17 3v3M4 8h16M5 5h14v15H5z",
  "/admin/leadership": "M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 19a6 6 0 0 1 12 0",
  "/admin/gallery": "M4 6h16v12H4zM8 14l2.5-2.5L13 14l2-2 3 3",
  "/admin/sponsors": "M12 3l2.2 4.6L19 8.2l-3.5 3.4.8 4.9L12 14.8 7.7 16.5l.8-4.9L5 8.2l4.8-.6L12 3z",
  "/admin/past-questions": "M7 4h7l4 4v12H7zM14 4v4h4M9 12h6M9 16h6",
  "/admin/associations": "M7 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM17 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4 20a5 5 0 0 1 6 0M14 20a5 5 0 0 1 6 0",
  "/admin/pages": "M6 4h12v16H6zM9 8h6M9 12h6",
  "/admin/users": "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0",
  "/admin/activity": "M4 19V5M4 19h16M8 15l3-4 2 2 4-6",
  "/admin/settings": "M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM12 3v2M12 19v2M3 12h2M19 12h2",
};

type AdminSidebarProps = {
  onNavigate?: () => void;
  showClose?: boolean;
  onClose?: () => void;
  className?: string;
};

export function AdminSidebar({ onNavigate, showClose = false, onClose, className = "" }: AdminSidebarProps) {
  const pathname = usePathname();

  function isActive(href: string) {
    const current = internalAdminPath(pathname);
    if (href === "/admin") return current === "/admin";
    return current === href || current.startsWith(`${href}/`);
  }

  return (
    <aside className={`flex h-full flex-col rounded-[28px] bg-white p-5 shadow-[0_8px_40px_-12px_rgba(15,23,42,0.08)] ${className}`}>
      <div className="flex items-start justify-between gap-3 px-2 py-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">MSA</p>
          <p className="mt-1 text-xl font-bold text-slate-900">Admin Panel</p>
        </div>
        {showClose && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
            aria-label="Close menu"
          >
            <Icon d="M6 6l12 12M18 6 6 18" />
          </button>
        )}
      </div>

      <p className="mt-6 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 lg:mt-8">Menu</p>
      <nav className="mt-3 flex flex-col gap-1">
        {adminNav.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={toAdminHref(item.href)}
              onClick={() => onNavigate?.()}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all ${
                active
                  ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Icon d={icons[item.href] ?? icons["/admin"]} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <p className="mt-8 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">Others</p>
      <div className="mt-3 flex flex-col gap-1">
        <Link
          href={toPublicHref("/")}
          target="_blank"
          onClick={() => onNavigate?.()}
          className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
        >
          <Icon d="M14 5h5v5M19 5l-8 8M10 6H6v12h12v-4" />
          View website
        </Link>
        <form action={logout}>
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <Icon d="M10 7V5a2 2 0 0 1 2-2h7v18h-7a2 2 0 0 1-2-2v-2M4 12h11M12 8l4 4-4 4" />
            Sign out
          </button>
        </form>
      </div>

      <div className="mt-auto rounded-2xl bg-slate-50 p-4">
        <p className="text-xs font-semibold text-slate-900">Faculty record</p>
        <p className="mt-1 text-xs leading-relaxed text-slate-500">
          Published items appear on the public site. Drafts stay in this panel.
        </p>
      </div>
    </aside>
  );
}
