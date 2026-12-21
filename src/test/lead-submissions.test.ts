import { describe, expect, it } from "vitest";

import { fields, leadSubmissionSchema, leadText } from "@/lib/lead-submissions";

const valid = {
  ...Object.fromEntries(
    fields.map((f) => [f.key, f.multi ? [f.options![0]] : (f.options?.[0] ?? "Sample")]),
  ),
  email: "a@example.com",
  phone: "+971 50 123 4567",
  rate: "",
  consent: true,
  id: "11111111-1111-4111-8111-111111111111",
};

describe("lead validation", () => {
  it("accepts a complete enquiry", () => {
    expect(leadSubmissionSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects missing consent and bad phone", () => {
    expect(leadSubmissionSchema.safeParse({ ...valid, consent: false }).success).toBe(false);
    expect(leadSubmissionSchema.safeParse({ ...valid, phone: "+971 " }).success).toBe(false);
  });
  it("puts every field in the WhatsApp message", () => {
    const text = leadText(valid);
    for (const f of fields) expect(text).toContain(f.label);
  });
});
