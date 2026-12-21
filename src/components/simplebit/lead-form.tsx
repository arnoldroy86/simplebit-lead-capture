import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check, LoaderCircle, LockKeyhole } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { submitLeadSubmission } from "@/lib/lead-submissions.functions";
import {
  businessTypeOptions,
  leadSubmissionSchema,
  monthlyVolumeOptions,
  type LeadSubmissionInput,
} from "@/lib/lead-submissions";

const emptyForm = {
  name: "",
  email: "",
  company: "",
  businessType: "",
  monthlyVolume: "",
  trap: "",
};

type LeadFormState = typeof emptyForm;
type FormErrors = Partial<Record<keyof LeadSubmissionInput, string>>;

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return <p id={id} className="mt-1.5 text-xs font-medium text-destructive">{message}</p>;
}

export function LeadForm() {
  const [form, setForm] = useState<LeadFormState>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formError, setFormError] = useState("");
  const [submittedName, setSubmittedName] = useState("");
  const submit = useServerFn(submitLeadSubmission);
  const mutation = useMutation({ mutationFn: submit });

  function updateField<K extends keyof LeadFormState>(field: K, value: LeadFormState[K]) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setFormError("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;

    const parsed = leadSubmissionSchema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: FormErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof LeadSubmissionInput | undefined;
        if (field && !nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setFormError("");
    mutation.mutate(
      { data: parsed.data },
      {
        onSuccess: (result) => {
          if (!result.ok) {
            setFormError("We couldn’t send your enquiry. Please try again in a moment.");
            return;
          }
          setSubmittedName(parsed.data.name.split(" ")[0] ?? parsed.data.name);
        },
        onError: () => setFormError("We couldn’t send your enquiry. Please check your details and try again."),
      },
    );
  }

  function resetForm() {
    setForm(emptyForm);
    setSubmittedName("");
    setErrors({});
    setFormError("");
    mutation.reset();
  }

  if (submittedName) {
    return (
      <div className="flex min-h-[590px] flex-col items-center justify-center px-6 text-center" role="status" aria-live="polite">
        <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-9" strokeWidth={2.5} />
        </div>
        <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Enquiry received</p>
        <h2 className="text-3xl font-extrabold tracking-[-0.045em]">Thanks, {submittedName}.</h2>
        <p className="mt-4 max-w-xs text-base leading-7 text-muted-foreground">
          Your details are with the Simplebit team. We’ll take it from here.
        </p>
        <Button type="button" variant="outline" onClick={resetForm} className="mt-8 h-11 rounded-full px-6">
          Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="px-6 pb-6 pt-7 sm:px-8 sm:pb-8">
      <div className="mb-6">
        <p className="mb-2 font-mono text-[0.68rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">Start a conversation</p>
        <h2 className="text-[1.75rem] font-extrabold leading-tight tracking-[-0.045em]">Let’s make payments simple.</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Tell us a little about your business.</p>
      </div>

      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="lead-name" className="mb-2 block text-xs font-semibold">Your name</Label>
            <Input
              id="lead-name"
              name="name"
              autoComplete="name"
              placeholder="Alex Morgan"
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "lead-name-error" : undefined}
              maxLength={100}
              className="h-11 rounded-xl bg-background px-3.5"
            />
            <FieldError id="lead-name-error" message={errors.name} />
          </div>
          <div>
            <Label htmlFor="lead-company" className="mb-2 block text-xs font-semibold">Company</Label>
            <Input
              id="lead-company"
              name="company"
              autoComplete="organization"
              placeholder="Your company"
              value={form.company}
              onChange={(event) => updateField("company", event.target.value)}
              aria-invalid={Boolean(errors.company)}
              aria-describedby={errors.company ? "lead-company-error" : undefined}
              maxLength={120}
              className="h-11 rounded-xl bg-background px-3.5"
            />
            <FieldError id="lead-company-error" message={errors.company} />
          </div>
        </div>

        <div>
          <Label htmlFor="lead-email" className="mb-2 block text-xs font-semibold">Work email</Label>
          <Input
            id="lead-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "lead-email-error" : undefined}
            maxLength={255}
            className="h-11 rounded-xl bg-background px-3.5"
          />
          <FieldError id="lead-email-error" message={errors.email} />
        </div>

        <div>
          <Label htmlFor="lead-business-type" className="mb-2 block text-xs font-semibold">What kind of business do you run?</Label>
          <Select value={form.businessType} onValueChange={(value) => updateField("businessType", value)}>
            <SelectTrigger
              id="lead-business-type"
              aria-invalid={Boolean(errors.businessType)}
              aria-describedby={errors.businessType ? "lead-business-type-error" : undefined}
              className="h-11 rounded-xl bg-background px-3.5"
            >
              <SelectValue placeholder="Select your business type" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {businessTypeOptions.map((option) => (
                <SelectItem key={option.value} value={option.value} className="py-2.5">{option.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError id="lead-business-type-error" message={errors.businessType} />
        </div>

        <div>
          <Label htmlFor="lead-volume" className="mb-2 block text-xs font-semibold">Expected monthly payment volume</Label>
          <Select value={form.monthlyVolume} onValueChange={(value) => updateField("monthlyVolume", value)}>
            <SelectTrigger
              id="lead-volume"
              aria-invalid={Boolean(errors.monthlyVolume)}
              aria-describedby={errors.monthlyVolume ? "lead-volume-error" : undefined}
              className="h-11 rounded-xl bg-background px-3.5"
            >
              <SelectValue placeholder="Select a range" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {monthlyVolumeOptions.map((option) => (
                <SelectItem key={option.value} value={option.value} className="py-2.5">{option.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError id="lead-volume-error" message={errors.monthlyVolume} />
        </div>

        <div className="absolute -left-[10000px] top-auto size-px overflow-hidden" aria-hidden="true">
          <Label htmlFor="lead-trap">Leave this field empty</Label>
          <Input
            id="lead-trap"
            name="trap"
            tabIndex={-1}
            autoComplete="off"
            value={form.trap}
            onChange={(event) => updateField("trap", event.target.value)}
          />
        </div>
      </div>

      {formError ? <p className="mt-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive" role="alert">{formError}</p> : null}

      <Button type="submit" disabled={mutation.isPending} className="mt-6 h-12 w-full rounded-xl text-sm font-bold shadow-none">
        {mutation.isPending ? <LoaderCircle className="animate-spin" /> : <ArrowRight />}
        {mutation.isPending ? "Sending your enquiry…" : "Send my enquiry"}
      </Button>
      <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[0.7rem] leading-5 text-muted-foreground">
        <LockKeyhole className="size-3.5" />
        Your details stay private. No commitment required.
      </p>
    </form>
  );
}
