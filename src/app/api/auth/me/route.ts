import { NextRequest, NextResponse } from "next/server";
import { mapSupabaseAuthError } from "@/lib/supabase/config";
import { createRouteSupabaseClient } from "@/lib/supabase/route-client";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const client = createRouteSupabaseClient(request);
  if (!client) {
    return NextResponse.json(
      { user: null, error: "Authentication service is not configured." },
      { status: 503 }
    );
  }

  try {
    const {
      data: { user },
      error,
    } = await client.supabase.auth.getUser();

    if (error || !user) {
      return NextResponse.json(
        { user: null, error: "Not authenticated." },
        { status: 401 }
      );
    }

    const response = NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: (user.user_metadata?.full_name as string | undefined) ?? null,
      },
    });
    return client.applyCookies(response);
  } catch (err) {
    const mapped = mapSupabaseAuthError(err);
    return NextResponse.json(
      { user: null, error: mapped.message },
      { status: mapped.status }
    );
  }
}
