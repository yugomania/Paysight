import type { CookieOptions } from "@supabase/ssr";

export interface SupabaseConfig {
  url: string;
  publishableKey: string;
}

/**
 * Returns validated Supabase URL and publishable/anon key, or null when missing/malformed.
 */
export function getSupabaseConfig(): SupabaseConfig | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
  const publishableKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ?? "";

  if (!url || !publishableKey) return null;

  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
  } catch {
    return null;
  }

  return { url, publishableKey };
}

/**
 * Determines whether the incoming request arrived over HTTPS (including Render's reverse proxy).
 */
export function isSecureCookieRequest(request?: Request): boolean {
  if (!request) {
    const appUrl =
      process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
      process.env.FRONTEND_URL?.trim() ||
      "";
    if (appUrl.startsWith("https://")) return true;
    return process.env.NODE_ENV === "production" && !appUrl.startsWith("http://localhost");
  }

  const forwardedProto = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim()
    .toLowerCase();
  if (forwardedProto) {
    return forwardedProto === "https";
  }

  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return process.env.NODE_ENV === "production";
  }
}

/**
 * Resolves the external app origin for redirects and email confirmation links
 * without falling back to an internal Render port like localhost:10000.
 */
export function getAppOrigin(request: Request): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.FRONTEND_URL?.trim() ||
    "";
  if (configured) {
    try {
      return new URL(configured).origin;
    } catch {
      // Fall through to request headers
    }
  }

  const forwardedHost = request.headers
    .get("x-forwarded-host")
    ?.split(",")[0]
    ?.trim();
  const host = forwardedHost || request.headers.get("host")?.trim();
  if (host) {
    const proto = isSecureCookieRequest(request) ? "https" : "http";
    return `${proto}://${host}`;
  }

  return new URL(request.url).origin;
}

/**
 * Enforces httpOnly, SameSite=Lax, and request-aware Secure flags on Supabase session cookies.
 */
export function buildAuthCookieOptions(
  options: CookieOptions | undefined,
  isSecure: boolean
): CookieOptions {
  return {
    ...options,
    path: options?.path ?? "/",
    sameSite: "lax",
    httpOnly: true,
    secure: isSecure,
  };
}

/**
 * Maps Supabase auth errors and network/DNS failures to clear, user-facing messages and HTTP status codes.
 */
export function mapSupabaseAuthError(err: unknown): {
  status: number;
  message: string;
} {
  const rawMessage =
    err instanceof Error
      ? err.message
      : typeof err === "object" && err !== null && "message" in err
        ? String((err as { message: unknown }).message)
        : "Authentication failed.";

  const causeCode =
    typeof err === "object" &&
    err !== null &&
    "cause" in err &&
    typeof (err as { cause?: { code?: unknown } }).cause?.code === "string"
      ? (err as { cause: { code: string } }).cause.code
      : "";

  const lower = rawMessage.toLowerCase();

  if (
    causeCode === "ENOTFOUND" ||
    causeCode === "ECONNREFUSED" ||
    causeCode === "ETIMEDOUT" ||
    lower.includes("fetch failed") ||
    lower.includes("enotfound") ||
    lower.includes("network")
  ) {
    return {
      status: 503,
      message:
        "Authentication service is unreachable. Verify NEXT_PUBLIC_SUPABASE_URL points to an active Supabase project.",
    };
  }

  if (
    lower.includes("already registered") ||
    lower.includes("already exists") ||
    lower.includes("user already")
  ) {
    return {
      status: 409,
      message:
        "An account with this email already exists. Please sign in instead.",
    };
  }

  if (
    lower.includes("invalid login credentials") ||
    lower.includes("invalid credentials") ||
    lower.includes("wrong")
  ) {
    return {
      status: 401,
      message: "Incorrect email or password. Please check your credentials.",
    };
  }

  if (lower.includes("email not confirmed") || lower.includes("confirm")) {
    return {
      status: 403,
      message:
        "Please confirm your email address before signing in. Check your inbox.",
    };
  }

  if (lower.includes("weak") || lower.includes("at least") || lower.includes("password")) {
    return {
      status: 400,
      message: rawMessage,
    };
  }

  if (lower.includes("rate limit") || lower.includes("too many")) {
    return {
      status: 429,
      message: "Too many authentication attempts. Please wait a moment and try again.",
    };
  }

  return {
    status: 400,
    message: rawMessage || "Authentication request failed.",
  };
}
