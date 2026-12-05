import { createServerClient, type CookieOptions } from "@supabase/ssr";
import type { NextRequest, NextResponse } from "next/server";
import {
  buildAuthCookieOptions,
  getSupabaseConfig,
  isSecureCookieRequest,
} from "./config";

interface PendingCookie {
  name: string;
  value: string;
  options?: CookieOptions;
}

/**
 * Creates a Supabase server client bound to a NextRequest and collects any
 * session cookies so they can be attached to the outgoing NextResponse with
 * httpOnly, SameSite=Lax, and HTTPS-aware Secure flags.
 */
export function createRouteSupabaseClient(request: NextRequest) {
  const config = getSupabaseConfig();
  if (!config) return null;

  const isSecure = isSecureCookieRequest(request);
  const pendingCookies: PendingCookie[] = [];

  const supabase = createServerClient(config.url, config.publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        pendingCookies.push(...cookiesToSet);
      },
    },
  });

  function applyCookies<T extends NextResponse>(response: T): T {
    for (const { name, value, options } of pendingCookies) {
      response.cookies.set(
        name,
        value,
        buildAuthCookieOptions(options, isSecure)
      );
    }
    return response;
  }

  return { supabase, applyCookies, isSecure };
}
