import { NextResponse, type NextRequest } from "next/server";
import {
  ADMIN_INTERNAL_PREFIX,
  hostsConfigured,
  isAdminHost,
  isApexHost,
  normalizeHost,
  toAdminExternalPath,
} from "@/lib/hosts";
import { SESSION_COOKIE } from "@/lib/session-cookie";

function notFound() {
  return new NextResponse(null, { status: 404 });
}

function isAdminLoginPath(pathname: string) {
  return pathname === "/admin/login" || pathname.startsWith("/admin/login/");
}

function hasSessionCookie(request: NextRequest) {
  return request.cookies.has(SESSION_COOKIE);
}

function requireSession(
  request: NextRequest,
  options: { isAdminApi: boolean; redirectPath: string; loginPath: string },
) {
  if (hasSessionCookie(request)) return NextResponse.next();
  if (options.isAdminApi) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const loginUrl = new URL(options.loginPath, request.url);
  if (options.redirectPath && options.redirectPath !== "/") {
    loginUrl.searchParams.set("from", options.redirectPath);
  }
  return NextResponse.redirect(loginUrl);
}

/** The same request at an internal path, keeping its query (e.g. ?q= for admin search, ?saved=1). */
function internalUrl(request: NextRequest, pathname: string) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  return url;
}

function legacyPathProxy(request: NextRequest, pathname: string) {
  const isAdminPage = pathname.startsWith("/admin") && !isAdminLoginPath(pathname);
  const isAdminApi = pathname.startsWith("/api/admin");
  if (!isAdminPage && !isAdminApi) return NextResponse.next();
  return requireSession(request, {
    isAdminApi,
    redirectPath: pathname,
    loginPath: "/admin/login",
  });
}

export function proxy(request: NextRequest) {
  const host = normalizeHost(request.headers.get("host"));
  const { pathname } = request.nextUrl;

  if (!hostsConfigured()) {
    return legacyPathProxy(request, pathname);
  }

  if (isApexHost(host)) {
    if (pathname === "/admin" || pathname.startsWith("/admin/")) return notFound();
    if (pathname.startsWith("/api/admin")) return notFound();
    return NextResponse.next();
  }

  if (isAdminHost(host)) {
    if (pathname.startsWith("/api")) {
      if (pathname.startsWith("/api/admin")) {
        return requireSession(request, {
          isAdminApi: true,
          redirectPath: pathname,
          loginPath: "/login",
        });
      }
      return NextResponse.next();
    }

    if (pathname === "/login" || pathname.startsWith("/login/")) {
      if (hasSessionCookie(request)) {
        return NextResponse.redirect(new URL("/", request.url));
      }
      return NextResponse.rewrite(internalUrl(request, `${ADMIN_INTERNAL_PREFIX}/login`));
    }

    if (isAdminLoginPath(pathname)) {
      if (hasSessionCookie(request)) {
        return NextResponse.redirect(new URL("/", request.url));
      }
      if (pathname !== "/admin/login") return NextResponse.next();
      return NextResponse.redirect(new URL("/login", request.url));
    }

    if (pathname.startsWith(ADMIN_INTERNAL_PREFIX)) {
      return requireSession(request, {
        isAdminApi: false,
        redirectPath: toAdminExternalPath(pathname),
        loginPath: "/login",
      });
    }

    if (!hasSessionCookie(request)) {
      const loginUrl = new URL("/login", request.url);
      if (pathname !== "/") loginUrl.searchParams.set("from", pathname);
      return NextResponse.redirect(loginUrl);
    }

    const internalPath =
      pathname === "/" ? ADMIN_INTERNAL_PREFIX : `${ADMIN_INTERNAL_PREFIX}${pathname}`;
    return NextResponse.rewrite(internalUrl(request, internalPath));
  }

  if (pathname.startsWith("/api/admin")) return notFound();
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|mp4|pdf)$).*)",
  ],
};
