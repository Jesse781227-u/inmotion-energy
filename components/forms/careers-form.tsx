"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckboxField, FormStatus, SelectField, TextAreaField, TextField } from "@/components/forms/form-fields";
import { DemoSuccess } from "@/components/forms/demo-success";
import { Button } from "@/components/ui/button";
import { saveDemoSubmission } from "@/lib/demo-storage";
import { createReference, isValidEmail, isValidPhone } from "@/lib/utils";

const disciplines = [
  "Subsurface and geoscience",
  "Drilling and wells",
  "Facilities and process engineering",
  "Field operations",
  "Health, safety and environment",
  "Procurement and supply chain",
  "Commercial and finance",
  "Other",
] as const;

const stages = ["Student or graduate", "Early career", "Experienced", "Senior or specialist"] as const;

type Errors = Partial<Record<"fullName" | "email" | "phone" | "discipline" | "stage" | "message" | "consent", string>>;

export function CareersForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [discipline, setDiscipline] = useState("");
  const [stage, setStage] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [reference, setReference] = useState<string | null>(null);

  useEffect(() => {
    if (!reference) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById("demo-success");
      if (!target) return;
      const top = window.scrollY + target.getBoundingClientRect().top - 120;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      target.focus({ preventScroll: true });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [reference]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const next: Errors = {};
    if (fullName.trim().length < 2) next.fullName = "Please enter your full name.";
    if (!isValidEmail(email)) next.email = "Enter a valid email address.";
    if (!isValidPhone(phone)) next.phone = "Enter a valid telephone number.";
    if (!discipline) next.discipline = "Select a discipline.";
    if (!stage) next.stage = "Select a career stage.";
    if (message.trim().length < 15) next.message = "Please add a little more detail.";
    if (!consent) next.consent = "Please confirm that you understand this is a demonstration.";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setStatus("error");
      window.setTimeout(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), 50);
      return;
    }

    setStatus("submitting");
    await new Promise((resolve) => window.setTimeout(resolve, 900));
    const ref = createReference("CAR");
    saveDemoSubmission("careers", ref, { fullName, email, phone, discipline, stage, message, consent });
    setStatus("idle");
    setReference(ref);
  };

  if (reference) {
    return (
      <DemoSuccess
        tone="light"
        title="Interest captured"
        reference={reference}
        summary={[
          { label: "Name", value: fullName },
          { label: "Discipline", value: discipline },
        ]}
        links={[
          { label: "Return home", href: "/" },
          { label: "About the company", href: "/about" },
        ]}
      />
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField name="careers-full-name" label="Full name" value={fullName} onChange={setFullName} error={errors.fullName} autoComplete="name" required tone="light" />
        <TextField name="careers-email" label="Email" type="email" inputMode="email" value={email} onChange={setEmail} error={errors.email} autoComplete="email" required tone="light" />
        <TextField name="careers-phone" label="Phone" type="tel" inputMode="tel" value={phone} onChange={setPhone} error={errors.phone} autoComplete="tel" required tone="light" />
        <SelectField name="careers-stage" label="Career stage" value={stage} onChange={setStage} error={errors.stage} options={stages} required tone="light" />
      </div>
      <SelectField name="careers-discipline" label="Discipline" value={discipline} onChange={setDiscipline} error={errors.discipline} options={disciplines} required tone="light" />
      <TextAreaField name="careers-message" label="Your experience" value={message} onChange={setMessage} error={errors.message} placeholder="What you have worked on and what you would like to do next." required rows={5} tone="light" />
      <CheckboxField
        name="careers-consent"
        label="I understand this form is a demonstration. My details stay in this browser and are not sent to Inmotion Energy."
        checked={consent}
        onChange={setConsent}
        error={errors.consent}
        required
        tone="light"
      />
      {status === "error" && <FormStatus status="error" message="Please review the highlighted fields." />}
      {status === "submitting" && <FormStatus status="submitting" />}
      <Button type="submit" variant="light" disabled={status === "submitting"}>
        {status === "submitting" ? "Capturing details" : "Register interest"}
      </Button>
    </form>
  );
}
