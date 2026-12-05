import { NextResponse, type NextRequest } from "next/server";
import { sanitizeNextParam } from "@/lib/auth/validation";
import { getAppOrigin } from "@/lib/supabase/config";
import { createRouteSupabaseClient } from "@/lib/supabase/route-client";

/**
 * Auth callback handler for Supabase email confirmation.
 * Exchanges the one-time code from the confirmation email for an httpOnly session.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const origin = getAppOrigin(request);
  const code = searchParams.get("code");
  const next = sanitizeNextParam(searchParams.get("next"));

  if (code) {
    const client = createRouteSupabaseClient(request);
    if (client) {
      try {
        const { error } = await client.supabase.auth.exchangeCodeForSession(code);
        if (!error) {
          return client.applyCookies(NextResponse.redirect(`${origin}${next}`));
        }
      } catch {
        // Fall through to confirmation_failed redirect
      }
    }
  }

  return NextResponse.redirect(
    `${origin}/auth/login?error=confirmation_failed`
  );
}
