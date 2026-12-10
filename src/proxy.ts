import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_SESSION_COOKIE, verifyAdminSessionToken } from "@/lib/adminAuth";

function isPublicApiRequest(pathname: string, method: string): boolean {
  const m = method.toUpperCase();

  // Auth login / logout / session check
  if (pathname === "/api/admin/auth") return true;

  // Public customer enquiry / visa / quote submissions
  if (pathname === "/api/enquiries" && m === "POST") return true;

  // Public read-only catalog endpoints
  if (m === "GET") {
    if (
      pathname === "/api/packages" ||
      pathname.startsWith("/api/packages/") ||
      pathname === "/api/destinations" ||
      pathname.startsWith("/api/destinations/") ||
      pathname === "/api/departures"
    ) {
      return true;
    }
  }

  return false;
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const sessionToken = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const isAuthenticated = await verifyAdminSessionToken(sessionToken);

  // Protect all /admin routes except /admin/login
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    if (pathname === "/admin/login") {
      if (isAuthenticated) {
        return NextResponse.redirect(new URL("/admin", request.url));
      }
      return NextResponse.next();
    }

    if (!isAuthenticated) {
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("next", `${pathname}${search}`);
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  }

  // Protect admin-only /api routes
  if (pathname.startsWith("/api/")) {
    if (isPublicApiRequest(pathname, request.method)) {
      return NextResponse.next();
    }

    if (!isAuthenticated) {
      return NextResponse.json(
        { error: "Admin authentication required." },
        { status: 401 }
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/:path*"],
};
