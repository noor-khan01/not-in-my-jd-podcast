import { createFileRoute } from "@tanstack/react-router";

import { unsubscribeByToken } from "@/lib/forms.server";

const UUID = /^[0-9a-f-]{36}$/i;

// One-click unsubscribe (RFC 8058) for mail clients; the token itself is the credential.
export const Route = createFileRoute("/api/public/unsubscribe")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const token = new URL(request.url).searchParams.get("token") ?? "";
        if (!UUID.test(token)) return new Response("Bad request", { status: 400 });
        await unsubscribeByToken(token);
        return new Response("OK");
      },
    },
  },
});
