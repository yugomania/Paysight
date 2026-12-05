import { NextRequest, NextResponse } from "next/server";
import { mapSupabaseAuthError } from "@/lib/supabase/config";
import { createRouteSupabaseClient } from "@/lib/supabase/route-client";

export async function POST(request: NextRequest) {
  const client = createRouteSupabaseClient(request);
  if (!client) {
    return NextResponse.json({ success: true });
  }

  try {
    await client.supabase.auth.signOut();
    const response = NextResponse.json({ success: true });
    return client.applyCookies(response);
  } catch (err) {
    const mapped = mapSupabaseAuthError(err);
    return NextResponse.json({ error: mapped.message }, { status: mapped.status });
  }
}
