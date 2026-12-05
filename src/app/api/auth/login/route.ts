import { NextRequest, NextResponse } from "next/server";
import { sanitizeNextParam, validateSignInForm } from "@/lib/auth/validation";
import {
  checkRateLimit,
  getClientIdentifier,
  rateLimitExceededResponse,
} from "@/lib/security/rate-limit";
import { mapSupabaseAuthError } from "@/lib/supabase/config";
import { createRouteSupabaseClient } from "@/lib/supabase/route-client";

export async function POST(request: NextRequest) {
  const rl = checkRateLimit({
    key: `auth-login:${getClientIdentifier(request)}`,
    limit: 20,
    windowMs: 60_000,
  });
  if (!rl.allowed) {
    return rateLimitExceededResponse(rl);
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const redirectTo = sanitizeNextParam(
    typeof body.next === "string" ? body.next : undefined
  );

  const validationError = validateSignInForm(email, password);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const client = createRouteSupabaseClient(request);
  if (!client) {
    return NextResponse.json(
      {
        error:
          "Supabase authentication is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.",
      },
      { status: 503 }
    );
  }

  try {
    const { data, error } = await client.supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      const mapped = mapSupabaseAuthError(error);
      return NextResponse.json({ error: mapped.message }, { status: mapped.status });
    }

    const response = NextResponse.json({
      user: data.user
        ? {
            id: data.user.id,
            email: data.user.email,
            name:
              (data.user.user_metadata?.full_name as string | undefined) ?? null,
          }
        : null,
      redirectTo,
    });

    return client.applyCookies(response);
  } catch (err) {
    const mapped = mapSupabaseAuthError(err);
    return NextResponse.json({ error: mapped.message }, { status: mapped.status });
  }
}
