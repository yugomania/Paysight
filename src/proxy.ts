import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import {
  buildAuthCookieOptions,
  getSupabaseConfig,
  isSecureCookieRequest,
} from "@/lib/supabase/config";

const PUBLIC_API_PREFIXES = [
  "/api/health",
  "/api/auth/",
  "/api/webhooks/paypal",
];

function isPublicApiRoute(pathname: string): boolean {
  return PUBLIC_API_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

/**
 * Next.js 16 proxy for Supabase session refresh and route-level access control.
 *   - /dashboard/* → requires authenticated session (redirects unauthenticated users to /)
 *   - /api/*       → requires authenticated session (except /api/health, /api/auth/*, /api/webhooks/paypal)
 *   - /auth/login, /auth/signup → redirects authenticated users to /dashboard
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const config = getSupabaseConfig();

  if (!config) {
    if (pathname.startsWith("/dashboard")) {
      const landingUrl = request.nextUrl.clone();
      landingUrl.pathname = "/";
      landingUrl.search = "";
      return NextResponse.redirect(landingUrl);
    }
    if (pathname.startsWith("/api/") && !isPublicApiRoute(pathname)) {
      return NextResponse.json(
        { error: "Authentication service is not configured." },
        { status: 503 }
      );
    }
    return NextResponse.next({ request });
  }

  let supabaseResponse = NextResponse.next({ request });
  const isSecure = isSecureCookieRequest(request);

  const supabase = createServerClient(config.url, config.publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(
            name,
            value,
            buildAuthCookieOptions(options, isSecure)
          )
        );
      },
    },
  });

  let user = null;
  try {
    const { data } = await supabase.auth.getUser();
    user = data.user;
  } catch {
    user = null;
  }

  if (pathname.startsWith("/dashboard") && !user) {
    const landingUrl = request.nextUrl.clone();
    landingUrl.pathname = "/";
    landingUrl.search = "";
    return NextResponse.redirect(landingUrl);
  }

  if (pathname.startsWith("/api/") && !isPublicApiRoute(pathname) && !user) {
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401 }
    );
  }

  if (
    user &&
    (pathname.startsWith("/auth/login") || pathname.startsWith("/auth/signup"))
  ) {
    const dashboardUrl = request.nextUrl.clone();
    dashboardUrl.pathname = "/dashboard";
    dashboardUrl.search = "";
    return NextResponse.redirect(dashboardUrl);
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
