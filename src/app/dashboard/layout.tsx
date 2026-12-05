import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Dashboard — PaySight",
};

/**
 * Dashboard layout — server-side auth guard.
 * Any page under /dashboard will be protected here, in addition to proxy.ts,
 * ensuring unauthenticated visitors are returned to the landing page.
 */
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!getSupabaseConfig()) {
    redirect("/");
  }

  let user = null;
  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    user = data.user;
  } catch {
    user = null;
  }

  if (!user) {
    redirect("/");
  }

  return <>{children}</>;
}
