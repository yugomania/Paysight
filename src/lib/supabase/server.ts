import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import {
  buildAuthCookieOptions,
  getSupabaseConfig,
  isSecureCookieRequest,
} from "./config";

/**
 * Server-side Supabase client using Next.js cookie store.
 * Must be called from Server Components, Server Actions, or Route Handlers.
 */
export async function createClient(request?: Request) {
  const config = getSupabaseConfig();
  if (!config) {
    throw new Error(
      "Missing or invalid NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY."
    );
  }

  const cookieStore = await cookies();
  const isSecure = isSecureCookieRequest(request);

  return createServerClient(config.url, config.publishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(
              name,
              value,
              buildAuthCookieOptions(options, isSecure)
            )
          );
        } catch {
          // setAll called from a Server Component — proxy.ts handles cookie refresh
        }
      },
    },
  });
}
