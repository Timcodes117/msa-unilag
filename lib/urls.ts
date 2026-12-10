import { hostsConfigured, toAdminExternalPath } from "@/lib/hosts";

function siteOrigin() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (raw) {
    try {
      return new URL(raw);
    } catch {
      /* fall through */
    }
  }
  return new URL("https://msaunilag.ng");
}

/** Browser path for an admin screen. `/admin/news` locally; `/news` on admin.msaunilag.ng. */
export function toAdminHref(path: string) {
  const [pathname, search] = path.split("?");
  const adminPath = pathname.startsWith("/admin")
    ? pathname
    : pathname === "/"
      ? "/admin"
      : `/admin${pathname}`;
  const href = hostsConfigured() ? toAdminExternalPath(adminPath) : adminPath;
  return search ? `${href}?${search}` : href;
}

/** Public site URL. Absolute when the dashboard is on a separate host. */
export function toPublicHref(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (!hostsConfigured()) return normalized;
  return `${siteOrigin().origin}${normalized}`;
}

/**
 * Where redirect() sends an admin: always the internal /admin path.
 *
 * After a Server Action, Next.js renders the redirect target by fetching it
 * from the server itself. That fetch does not get the admin subdomain's short
 * paths (/news → /admin/news in proxy.ts), so a short path like /news/<id>
 * rendered the public news page instead: the save worked but the admin saw
 * "This page couldn't load", and publishing again made a duplicate. The
 * internal path renders the right page wherever the fetch lands; on the
 * admin subdomain the proxy serves /admin/* as is, and the admin shell then
 * shows the short path in the address bar.
 */
export function adminRedirectPath(path: string) {
  const [pathname, search] = path.split("?");
  const internal = pathname === "/" ? "/admin" : pathname.startsWith("/admin") ? pathname : `/admin${pathname}`;
  return search ? `${internal}?${search}` : internal;
}

export function adminLoginHref() {
  return toAdminHref("/admin/login");
}

export function adminHomeHref() {
  return toAdminHref("/admin");
}

export function internalAdminPath(pathname: string) {
  if (pathname === "/login" || pathname.startsWith("/login/")) {
    return `/admin${pathname === "/login" ? "/login" : pathname}`;
  }
  if (pathname.startsWith("/admin")) return pathname;
  return pathname === "/" ? "/admin" : `/admin${pathname}`;
}
