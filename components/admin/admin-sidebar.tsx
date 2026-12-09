"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/app/admin/actions";
import { adminNavGroups } from "@/lib/site";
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
  "/admin/resources": "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM8 13h8",
  "/admin/associations": "M7 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM17 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4 20a5 5 0 0 1 6 0M14 20a5 5 0 0 1 6 0",
  "/admin/pages": "M6 4h12v16H6zM9 8h6M9 12h6",
  "/admin/users": "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0",
  "/admin/activity": "M4 19V5M4 19h16M8 15l3-4 2 2 4-6",
  "/admin/setup": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM8.5 12.5l2.5 2.5 4.5-5",
  "/admin/settings": "M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM12 3v2M12 19v2M3 12h2M19 12h2",
};

type AdminSidebarProps = {
  onNavigate?: () => void;
  showClose?: boolean;
  onClose?: () => void;
  className?: string;
  /** Who is signed in, e.g. "Ada Obi · Super Admin". */
  signedInAs?: string;
};

export function AdminSidebar({ onNavigate, showClose = false, onClose, className = "", signedInAs }: AdminSidebarProps) {
  const pathname = usePathname();

  function isActive(href: string) {
    const current = internalAdminPath(pathname);
    if (href === "/admin") return current === "/admin";
    return current === href || current.startsWith(`${href}/`);
  }

  const item = (active: boolean) =>
    `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
      active ? "bg-slate-100 font-semibold text-slate-900" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
    }`;

  return (
    <aside className={`flex h-full flex-col bg-white ${className}`}>
      <div className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-slate-200 px-5">
        <Link href={toAdminHref("/admin")} onClick={() => onNavigate?.()} className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/msa-logo.png" alt="" className="size-7 rounded-md" />
          <span className="text-sm font-semibold text-slate-900">MSA Admin</span>
        </Link>
        {showClose && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close menu"
          >
            <Icon d="M6 6l12 12M18 6 6 18" />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Admin">
        {adminNavGroups.map((group, index) => (
          <div key={group.label ?? index} className={index ? "mt-5" : undefined}>
            {group.label ? (
              <p className="mb-1.5 px-3 text-xs font-medium text-slate-400">{group.label}</p>
            ) : null}
            <div className="flex flex-col gap-0.5">
              {group.items.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={toAdminHref(link.href)}
                    onClick={() => onNavigate?.()}
                    aria-current={active ? "page" : undefined}
                    className={item(active)}
                  >
                    <Icon d={icons[link.href] ?? icons["/admin"]} />
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-slate-200 px-3 py-3">
        {signedInAs ? <p className="truncate px-3 pb-2 text-xs text-slate-500" title={signedInAs}>Signed in as {signedInAs}</p> : null}
        <Link href={toPublicHref("/")} target="_blank" onClick={() => onNavigate?.()} className={item(false)}>
          <Icon d="M14 5h5v5M19 5l-8 8M10 6H6v12h12v-4" />
          View website
        </Link>
        <form action={logout}>
          <button type="submit" className={`${item(false)} w-full hover:bg-red-50 hover:text-red-700`}>
            <Icon d="M10 7V5a2 2 0 0 1 2-2h7v18h-7a2 2 0 0 1-2-2v-2M4 12h11M12 8l4 4-4 4" />
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
