import { createServerFn } from "@tanstack/react-start";

import { businessTypeOptions, leadSubmissionSchema, monthlyVolumeOptions } from "./lead-submissions";

export const submitLeadSubmission = createServerFn({ method: "POST" })
  .inputValidator((data) => leadSubmissionSchema.parse(data))
  .handler(async ({ data }) => {
    const { name, email, company, businessType, monthlyVolume, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { error } = await supabaseAdmin.from("lead_submissions").insert({
      id,
      name,
      email,
      company,
      business_type: businessType,
      monthly_volume: monthlyVolume,
    });

    if (error) {
      console.error("Simplebit lead submission failed:", error.message);
      return { ok: false as const };
    }

    if (trap) return { ok: true as const };

    const businessLabel = businessTypeOptions.find((option) => option.value === businessType)?.label ?? businessType;
    const volumeLabel = monthlyVolumeOptions.find((option) => option.value === monthlyVolume)?.label ?? monthlyVolume;
    const { notifyOwner } = await import("@lovable.dev/email-js");
    const result = await notifyOwner(
      {
        subject: "New Simplebit website enquiry",
        text: `Name: ${name}\nWork email: ${email}\nCompany: ${company}\nBusiness type: ${businessLabel}\nMonthly volume: ${volumeLabel}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `simplebit-lead-${id}` },
    );

    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
