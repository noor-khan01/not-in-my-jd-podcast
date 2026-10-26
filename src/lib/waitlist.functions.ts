import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { queryOptions } from "@tanstack/react-query";

import type { Database } from "@/integrations/supabase/types";

/** Public, aggregate-only read: how many people are on the waitlist. Never returns rows. */
export const getWaitlistCount = createServerFn({ method: "GET" }).handler(async () => {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) return { count: null as number | null };

  const client = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, storage: undefined },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) {
          h.delete("Authorization");
        }
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });

  const { data, error } = await client.rpc("get_waitlist_count");
  if (error) {
    console.error("get_waitlist_count failed", error.message);
    return { count: null as number | null };
  }
  return { count: typeof data === "number" ? data : null };
});

export const waitlistCountQuery = queryOptions({
  queryKey: ["waitlist-count"],
  queryFn: () => getWaitlistCount(),
  staleTime: 60_000,
});
