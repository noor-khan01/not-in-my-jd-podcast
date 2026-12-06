import { supabaseAdmin } from "@/integrations/supabase/client.server";
import {
  ALERT_TO, alertEmail, firstWord, guestReplyEmail, safeSend, ukTime, welcomeEmail,
} from "./email.server";

export async function unsubscribeByToken(token: string): Promise<boolean> {
  const { data, error } = await supabaseAdmin
    .from("waitlist")
    .update({ unsubscribed_at: new Date().toISOString() })
    .eq("unsubscribe_token", token)
    .select("id");
  if (error) {
    console.error("[unsubscribe] failed", error.message);
    return false;
  }
  return (data?.length ?? 0) > 0;
}

export async function joinWaitlist(input: { first_name: string; email: string }) {
  const email = input.email.toLowerCase();
  const { data, error } = await supabaseAdmin
    .from("waitlist")
    .insert({ first_name: input.first_name, email })
    .select("id, unsubscribe_token")
    .single();
  if (error) {
    if (error.code === "23505") return { status: "already" as const };
    console.error("[waitlist] insert failed", error.message);
    return { status: "error" as const };
  }
  const when = ukTime();
  // Claim the welcome send atomically so it can only go out once per address.
  const { data: claimed } = await supabaseAdmin
    .from("waitlist")
    .update({ welcome_sent_at: new Date().toISOString() })
    .eq("id", data.id)
    .is("welcome_sent_at", null)
    .select("id");
  const tasks: Promise<unknown>[] = [
    safeSend("waitlist alert", {
      to: ALERT_TO,
      ...alertEmail(`New waitlist sign-up: ${input.first_name}`, [
        ["First name", input.first_name], ["Email", email], ["Date and time (UK)", when],
      ]),
    }),
  ];
  if (claimed?.length) {
    const w = welcomeEmail(input.first_name, data.unsubscribe_token);
    tasks.push(
      safeSend("welcome", {
        to: email, subject: w.subject, html: w.html, text: w.text,
        headers: {
          "List-Unsubscribe": `<${w.unsub}>`,
          "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
        },
      }),
    );
  }
  await Promise.all(tasks);
  return { status: "joined" as const };
}

export async function applyGuest(input: {
  full_name: string; email: string; role_title: string; company: string | null;
  linkedin_url: string | null; not_in_jd: string; side_project: string | null;
}) {
  const email = input.email.toLowerCase();
  const { error } = await supabaseAdmin.from("guest_applications").insert({ ...input, email });
  if (error) {
    console.error("[guest] insert failed", error.message);
    return { status: "error" as const };
  }
  const reply = guestReplyEmail(firstWord(input.full_name));
  await Promise.all([
    safeSend("guest reply", { to: email, ...reply }),
    safeSend("guest alert", {
      to: ALERT_TO,
      ...alertEmail(`New guest application: ${input.full_name}`, [
        ["Full name", input.full_name], ["Email", email], ["Role", input.role_title],
        ["Company", input.company], ["LinkedIn", input.linkedin_url],
        ["Not in my JD", input.not_in_jd], ["Anything of yours you'd like space for", input.side_project],
        ["Date and time (UK)", ukTime()],
      ]),
    }),
  ]);
  return { status: "sent" as const };
}
