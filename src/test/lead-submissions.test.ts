import { describe, expect, it } from "vitest";

import { leadSubmissionSchema } from "@/lib/lead-submissions";

const validSubmission = {
  name: "  Alex Morgan  ",
  email: "alex@example.com",
  company: "  Nara Studio  ",
  businessType: "ecommerce",
  monthlyVolume: "50k-250k",
  trap: "",
};

describe("lead submission validation", () => {
  it("accepts a complete enquiry and trims contact details", () => {
    const result = leadSubmissionSchema.parse(validSubmission);

    expect(result.name).toBe("Alex Morgan");
    expect(result.company).toBe("Nara Studio");
  });

  it("rejects an invalid email address", () => {
    expect(leadSubmissionSchema.safeParse({ ...validSubmission, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects an unsupported payment volume", () => {
    expect(leadSubmissionSchema.safeParse({ ...validSubmission, monthlyVolume: "unlimited" }).success).toBe(false);
  });

  it("enforces input length limits", () => {
    expect(leadSubmissionSchema.safeParse({ ...validSubmission, name: "a".repeat(101) }).success).toBe(false);
    expect(leadSubmissionSchema.safeParse({ ...validSubmission, company: "a".repeat(121) }).success).toBe(false);
  });
});
