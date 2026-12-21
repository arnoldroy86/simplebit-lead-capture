import { z } from "zod";

export const businessTypeValues = ["ecommerce", "retail", "services", "saas", "other"] as const;

export const businessTypeOptions = [
  { value: "ecommerce", label: "Ecommerce" },
  { value: "retail", label: "Retail & hospitality" },
  { value: "services", label: "Professional services" },
  { value: "saas", label: "SaaS & digital products" },
  { value: "other", label: "Something else" },
] as const;

export const monthlyVolumeValues = [
  "pre-revenue",
  "under-50k",
  "50k-250k",
  "250k-1m",
  "over-1m",
] as const;

export const monthlyVolumeOptions = [
  { value: "pre-revenue", label: "Just getting started" },
  { value: "under-50k", label: "Under AED 50k / month" },
  { value: "50k-250k", label: "AED 50k–250k / month" },
  { value: "250k-1m", label: "AED 250k–1m / month" },
  { value: "over-1m", label: "Over AED 1m / month" },
] as const;

export const leadSubmissionSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100, "Name must be under 100 characters"),
  email: z.string().trim().email("Enter a valid work email").max(255, "Email must be under 255 characters"),
  company: z.string().trim().min(2, "Please enter your company name").max(120, "Company name must be under 120 characters"),
  businessType: z.enum(businessTypeValues, { message: "Select your business type" }),
  monthlyVolume: z.enum(monthlyVolumeValues, { message: "Select your monthly payment volume" }),
  trap: z.string().max(200).optional().default(""),
});

export type LeadSubmissionInput = z.infer<typeof leadSubmissionSchema>;
