import { createServerFn } from "@tanstack/react-start";

import { leadSubmissionSchema, leadText, type LeadValues } from "./lead-submissions";

export const submitLeadSubmission = createServerFn({ method: "POST" })
  .inputValidator((data) => leadSubmissionSchema.parse(data))
  .handler(async ({ data }) => {
    const { trap, id, ...rest } = data;
    // Bots are dropped before anything is saved.
    if (trap) return { ok: true as const };
    const v = rest as unknown as LeadValues;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("lead_submissions").insert({
      id,
      name: String(v["name"]),
      email: String(v["email"]),
      company: String(v["company"]),
      business_type: String(v["industry"]),
      monthly_volume: String(v["volume"]),
      details: v as Record<string, string | string[] | boolean>,
    });
    // 23505: this enquiry id is already saved, so a retry is not a new lead.
    if (error?.code === "23505") return { ok: true as const };
    if (error) {
      console.error("Lead save failed:", error.message);
      return { ok: false as const };
    }
    try {
      const { notifyOwner } = await import("@lovable.dev/email-js");
      await notifyOwner(
        {
          subject: "New SimpleBit website enquiry",
          text: leadText(v),
          replyTo: String(v["email"]),
        },
        { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `simplebit-lead-${id}` },
      );
    } catch (e) {
      console.error("Lead saved, notification failed:", e);
    }
    return { ok: true as const };
  });
