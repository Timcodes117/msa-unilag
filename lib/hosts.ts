export function normalizeHost(host: string | null): string {
  if (!host) return "";
  return host.split(":")[0]?.toLowerCase() ?? "";
}

export function getApexHost(): string {
  return (
    process.env.APEX_HOST?.trim().toLowerCase() ||
    process.env.NEXT_PUBLIC_APEX_HOST?.trim().toLowerCase() ||
    ""
  );
}

export function getAdminHost(): string {
  return (
    process.env.ADMIN_HOST?.trim().toLowerCase() ||
    process.env.NEXT_PUBLIC_ADMIN_HOST?.trim().toLowerCase() ||
    ""
  );
}

export function hostsConfigured(): boolean {
  return Boolean(getApexHost() && getAdminHost());
}

export function isAdminHost(host: string): boolean {
  const admin = getAdminHost();
  if (!admin) return false;
  return host === admin;
}

export function isApexHost(host: string): boolean {
  const apex = getApexHost();
  if (!apex) return false;
  return host === apex || host === `www.${apex}`;
}

/** Internal routable prefix for admin UI (blocked on apex by proxy). */
export const ADMIN_INTERNAL_PREFIX = "/admin";

/** Map internal /admin/* path to the admin-host URL (/, /login, /news, …). */
export function toAdminExternalPath(internalPath: string): string {
  const [pathname, search] = internalPath.split("?");
  let external = pathname;
  if (pathname === ADMIN_INTERNAL_PREFIX || pathname === `${ADMIN_INTERNAL_PREFIX}/`) {
    external = "/";
  } else if (pathname.startsWith(`${ADMIN_INTERNAL_PREFIX}/`)) {
    external = pathname.slice(ADMIN_INTERNAL_PREFIX.length) || "/";
  }
  return search ? `${external}?${search}` : external;
}
