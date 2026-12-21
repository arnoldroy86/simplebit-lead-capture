import { z } from "zod";

export const WHATSAPP_NUMBER = "YOUR_WHATSAPP_NUMBER";
export const whatsappReady = /^\d{8,15}$/.test(WHATSAPP_NUMBER);

const l = (s: string) => s.split("|");
type Field = {
  key: string;
  label: string;
  step: 0 | 1 | 2;
  options?: string[];
  multi?: boolean;
  optional?: boolean;
  type?: string;
};
export const fields: Field[] = [
  { key: "company", label: "Company registered name", step: 0 },
  { key: "tradingName", label: "Trading name", step: 0, optional: true },
  { key: "website", label: "Business website", step: 0, type: "url" },
  {
    key: "industry",
    label: "Industry",
    step: 0,
    options: l(
      "Car Rental|Tours and Travel|Yacht Rental|E-commerce|Hospitality|Retail|Healthcare|Education|Logistics|Professional Services|Other",
    ),
  },
  {
    key: "emirate",
    label: "Business location",
    step: 0,
    options: l(
      "Dubai|Abu Dhabi|Sharjah|Ajman|Ras Al Khaimah|Fujairah|Umm Al Quwain|Other UAE Location",
    ),
  },
  {
    key: "licence",
    label: "Trade licence status",
    step: 0,
    options: l("Active UAE Trade Licence|Application in Progress|Not Yet Registered|Other"),
  },
  {
    key: "volume",
    label: "Monthly processing volume",
    step: 1,
    options: l(
      "Below AED 50,000|AED 50,000 – 100,000|AED 100,000 – 250,000|AED 250,000 – 500,000|AED 500,000 – 1 Million|AED 1 Million – 5 Million|AED 5 Million – 10 Million|Above AED 10 Million",
    ),
  },
  {
    key: "average",
    label: "Average transaction value",
    step: 1,
    options: l(
      "Below AED 100|AED 100 – 500|AED 500 – 1,000|AED 1,000 – 5,000|AED 5,000 – 10,000|Above AED 10,000",
    ),
  },
  {
    key: "provider",
    label: "Current payment provider",
    step: 1,
    options: l(
      "Network International|Magnati|Telr|Checkout.com|Amazon Payment Services|Stripe|Other|Not Currently Using a Payment Provider",
    ),
  },
  { key: "rate", label: "Current transaction rate (%)", step: 1, optional: true, type: "decimal" },
  {
    key: "methods",
    label: "Payment methods you need",
    step: 1,
    multi: true,
    options: l(
      "Visa / Mastercard|American Express|Apple Pay|Samsung Pay|Google Pay|Payment Links|QR Payments|Website Checkout|Other",
    ),
  },
  {
    key: "challenges",
    label: "Current challenges",
    step: 1,
    multi: true,
    options: l(
      "High transaction fees|Slow settlements|Hidden charges|Poor customer support|Failed transactions|Difficult reconciliation|Limited reporting|Expensive integration|Other",
    ),
  },
  { key: "name", label: "Full name", step: 2 },
  {
    key: "position",
    label: "Job title",
    step: 2,
    options: l(
      "Owner / Founder|CEO / Managing Director|Finance Manager|Operations Manager|E-commerce Manager|Other",
    ),
  },
  { key: "email", label: "Business email", step: 2, type: "email" },
  { key: "phone", label: "WhatsApp / mobile number", step: 2, type: "tel" },
  {
    key: "contactMethod",
    label: "Preferred contact method",
    step: 2,
    options: l("WhatsApp|Phone Call|Email"),
  },
  {
    key: "contactTime",
    label: "Preferred contact time",
    step: 2,
    options: l("Morning|Afternoon|Evening|Anytime"),
  },
  { key: "notes", label: "Additional requirements", step: 2, optional: true, type: "area" },
];

const shape: Record<string, z.ZodType> = {};
for (const f of fields) {
  const one = f.options
    ? z.enum(f.options as [string, ...string[]], { message: "Please choose an option" })
    : null;
  const text = z
    .string()
    .trim()
    .max(f.type === "area" ? 1000 : 120, "Too long");
  shape[f.key] = f.multi
    ? z.array(one!).min(1, "Choose at least one")
    : (one ?? (f.optional ? text : text.min(2, "This field is required")));
}
shape["email"] = z.string().trim().email("Enter a valid email").max(255);
shape["phone"] = z
  .string()
  .trim()
  .regex(/^\+[\d ()-]{8,20}$/, "Include the country code, e.g. +971 50 123 4567");
shape["rate"] = z
  .string()
  .trim()
  .regex(/^(\d{1,2}(\.\d{1,2})?)?$/, "Enter a number, e.g. 2.5");

export const leadSubmissionSchema = z.object({
  ...shape,
  consent: z.literal(true, { message: "Consent is required" }),
  trap: z.string().max(200).optional().default(""),
  id: z.string().uuid(),
});

export type LeadValues = Record<string, string | string[] | boolean>;

export function leadText(v: LeadValues) {
  const titles = ["BUSINESS INFORMATION", "PAYMENT REQUIREMENTS", "CONTACT INFORMATION"];
  return (
    "NEW SIMPLEBIT BUSINESS ENQUIRY\n\n" +
    titles
      .map(
        (t, i) =>
          t +
          "\n" +
          fields
            .filter((f) => f.step === i)
            .map((f) => `${f.label}: ${[v[f.key]].flat().join(", ") || "-"}`)
            .join("\n"),
      )
      .join("\n\n")
  );
}
