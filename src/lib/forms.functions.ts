import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { guestSchema, waitlistSchema } from "./schemas";
import { applyGuest, joinWaitlist, unsubscribeByToken } from "./forms.server";

export const joinWaitlistFn = createServerFn({ method: "POST" })
  .inputValidator((d) => waitlistSchema.parse(d))
  .handler(({ data }) => joinWaitlist(data));

export const applyGuestFn = createServerFn({ method: "POST" })
  .inputValidator((d) => guestSchema.parse(d))
  .handler(({ data }) => applyGuest(data));

export const unsubscribeFn = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ token: z.string().uuid() }).parse(d))
  .handler(async ({ data }) => ({ ok: await unsubscribeByToken(data.token) }));
