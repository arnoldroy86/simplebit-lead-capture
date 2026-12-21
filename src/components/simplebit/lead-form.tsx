import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";

import {
  fields,
  leadSubmissionSchema,
  leadText,
  WHATSAPP_NUMBER,
  whatsappReady,
  type LeadValues,
} from "@/lib/lead-submissions";
import { submitLeadSubmission } from "@/lib/lead-submissions.functions";

const start = (): LeadValues => ({
  ...Object.fromEntries(fields.map((f) => [f.key, f.multi ? [] : ""])),
  phone: "+971 ",
  consent: false,
  trap: "",
});
const box = "mt-1 w-full rounded-lg border bg-background px-3 py-3 text-base";
const btn = "min-h-12 rounded-lg px-5 font-bold";

export function LeadForm() {
  const [v, setV] = useState(start);
  const [id, setId] = useState("");
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "busy" | "failed" | "done">("idle");
  const submit = useServerFn(submitLeadSubmission);
  const set = (k: string, x: string | string[] | boolean) => setV((c) => ({ ...c, [k]: x }));

  async function next(e: FormEvent) {
    e.preventDefault();
    if (status === "busy") return;
    const key = id || crypto.randomUUID();
    setId(key);
    const parsed = leadSubmissionSchema.safeParse({ ...v, id: key });
    const found: Record<string, string> = {};
    for (const i of parsed.success ? [] : parsed.error.issues) {
      const k = String(i.path[0]);
      if (k === "consent" ? step === 2 : fields.some((f) => f.key === k && f.step === step))
        found[k] ??= i.message;
    }
    setErrors(found);
    if (Object.keys(found).length) return;
    if (step < 2) return setStep(step + 1);
    if (!parsed.success) return;
    setStatus("busy");
    // Opened during the click so popup blockers allow it.
    const tab = whatsappReady ? window.open("", "_blank") : null;
    if (tab) tab.opener = null;
    try {
      const r = await submit({ data: parsed.data });
      setStatus(r.ok ? "done" : "failed");
      if (r.ok) tab?.location.replace(wa);
      else tab?.close();
    } catch {
      tab?.close();
      setStatus("failed");
    }
  }

  const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(leadText(v))}`;
  const waLink = whatsappReady && (
    <a
      href={wa}
      target="_blank"
      rel="noopener noreferrer"
      className={`${btn} mt-4 flex items-center justify-center border`}
    >
      Send details on WhatsApp
    </a>
  );

  if (status === "done")
    return (
      <div role="status" className="p-8 text-center">
        <h3 className="text-3xl font-extrabold">Enquiry received</h3>
        <p className="mt-3 text-muted-foreground">
          Our Dubai payments team will review your requirements.
        </p>
        <p className="mt-3 text-sm">If WhatsApp opened, press send to start the chat.</p>
        {waLink}
      </div>
    );

  return (
    <form onSubmit={next} noValidate className="p-5 sm:p-8">
      <p className="text-sm font-bold">
        Step {step + 1} of 3:{" "}
        {["About your business", "Payment requirements", "Contact details"][step]}
      </p>
      <progress value={step + 1} max={3} className="mt-2 h-2 w-full accent-primary" />
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {fields
          .filter((f) => f.step === step)
          .map((f) => {
            const common = {
              id: f.key,
              value: String(v[f.key]),
              className: box,
              "aria-invalid": !!errors[f.key],
            };
            return (
              <div key={f.key} className={f.multi || f.type === "area" ? "sm:col-span-2" : ""}>
                {f.multi ? (
                  <fieldset>
                    <legend className="text-sm font-semibold">{f.label}</legend>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {f.options!.map((o) => {
                        const list = v[f.key] as string[];
                        return (
                          <label
                            key={o}
                            className="flex min-h-11 items-center gap-2 rounded-lg border px-3 text-sm"
                          >
                            <input
                              type="checkbox"
                              checked={list.includes(o)}
                              onChange={() =>
                                set(
                                  f.key,
                                  list.includes(o) ? list.filter((x) => x !== o) : [...list, o],
                                )
                              }
                            />
                            {o}
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                ) : (
                  <>
                    <label htmlFor={f.key} className="text-sm font-semibold">
                      {f.label}
                      {f.optional && " (optional)"}
                    </label>
                    {f.options ? (
                      <select {...common} onChange={(e) => set(f.key, e.target.value)}>
                        <option value="">Select</option>
                        {f.options.map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    ) : f.type === "area" ? (
                      <textarea {...common} rows={3} onChange={(e) => set(f.key, e.target.value)} />
                    ) : (
                      <input
                        {...common}
                        type={f.type === "email" || f.type === "tel" ? f.type : "text"}
                        inputMode={f.type === "decimal" || f.type === "url" ? f.type : undefined}
                        onChange={(e) => set(f.key, e.target.value)}
                      />
                    )}
                  </>
                )}
                {errors[f.key] && (
                  <p role="alert" className="mt-1 text-sm text-destructive">
                    {errors[f.key]}
                  </p>
                )}
              </div>
            );
          })}
      </div>
      {step === 2 && (
        <label className="mt-4 flex gap-3 text-sm">
          <input
            type="checkbox"
            checked={v["consent"] === true}
            onChange={(e) => set("consent", e.target.checked)}
          />
          I agree to be contacted by SimpleBit regarding my payment requirements and understand that
          my information will be handled in accordance with the applicable privacy policy.
        </label>
      )}
      {errors["consent"] && (
        <p role="alert" className="text-sm text-destructive">
          {errors["consent"]}
        </p>
      )}
      <input
        name="trap"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px]"
        value={String(v["trap"])}
        onChange={(e) => set("trap", e.target.value)}
      />
      {status === "failed" && (
        <div role="alert" className="mt-4 text-sm text-destructive">
          We could not record your enquiry. Please try again.{waLink}
        </div>
      )}
      <div className="mt-6 flex gap-3">
        {step > 0 && (
          <button type="button" onClick={() => setStep(step - 1)} className={`${btn} border`}>
            Back
          </button>
        )}
        <button
          disabled={status === "busy"}
          className={`${btn} flex-1 bg-primary text-primary-foreground`}
        >
          {step < 2 ? "Continue" : status === "busy" ? "Sending…" : "Get My Custom Payment Offer"}
        </button>
      </div>
    </form>
  );
}
