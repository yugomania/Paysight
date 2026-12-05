import { NextRequest, NextResponse } from "next/server";
import { validateSignUpForm } from "@/lib/auth/validation";
import {
  checkRateLimit,
  getClientIdentifier,
  rateLimitExceededResponse,
} from "@/lib/security/rate-limit";
import { getAppOrigin, mapSupabaseAuthError } from "@/lib/supabase/config";
import { createRouteSupabaseClient } from "@/lib/supabase/route-client";

export async function POST(request: NextRequest) {
  const rl = checkRateLimit({
    key: `auth-signup:${getClientIdentifier(request)}`,
    limit: 15,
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

  const name = typeof body.name === "string" ? body.name.trim() : undefined;
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const confirmPassword =
    typeof body.confirmPassword === "string" ? body.confirmPassword : password;

  const validationError = validateSignUpForm(
    email,
    password,
    confirmPassword,
    name
  );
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
    const origin = getAppOrigin(request);
    const { data, error } = await client.supabase.auth.signUp({
      email,
      password,
      options: {
        data: name ? { full_name: name } : undefined,
        emailRedirectTo: `${origin}/auth/callback`,
      },
    });

    if (error) {
      const mapped = mapSupabaseAuthError(error);
      return NextResponse.json({ error: mapped.message }, { status: mapped.status });
    }

    // Supabase returns an empty identities array instead of an error when an email
    // is already registered and email confirmation is enabled.
    if (
      data.user &&
      Array.isArray(data.user.identities) &&
      data.user.identities.length === 0
    ) {
      return NextResponse.json(
        {
          error:
            "An account with this email already exists. Please sign in instead.",
        },
        { status: 409 }
      );
    }

    const sessionActive = Boolean(data.session);
    const response = NextResponse.json(
      {
        user: data.user
          ? {
              id: data.user.id,
              email: data.user.email,
              name:
                (data.user.user_metadata?.full_name as string | undefined) ??
                name ??
                null,
            }
          : null,
        sessionActive,
        requiresEmailConfirmation: !sessionActive,
        redirectTo: sessionActive ? "/dashboard" : null,
      },
      { status: 201 }
    );

    return client.applyCookies(response);
  } catch (err) {
    const mapped = mapSupabaseAuthError(err);
    return NextResponse.json({ error: mapped.message }, { status: mapped.status });
  }
}
