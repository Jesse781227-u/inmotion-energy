"use client";

import { useEffect, useState } from "react";
import {
  CheckboxField,
  FormStatus,
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/forms/form-fields";
import { DemoSuccess } from "@/components/forms/demo-success";
import { Button } from "@/components/ui/button";
import { createReference, isValidEmail, isValidPhone } from "@/lib/utils";
import { saveDemoSubmission } from "@/lib/demo-storage";

const subjects = [
  "General enquiry",
  "Asset Development",
  "Exploration",
  "Oil & Gas Services",
  "Equipment Procurement",
  "Partnership",
] as const;

type Errors = Partial<
  Record<"fullName" | "email" | "phone" | "subject" | "message" | "consent", string>
>;

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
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

  const validate = () => {
    const next: Errors = {};
    if (fullName.trim().length < 2) next.fullName = "Please enter your full name.";
    if (!isValidEmail(email)) next.email = "Enter a valid email address.";
    if (!isValidPhone(phone)) next.phone = "Enter a valid telephone number.";
    if (!subject) next.subject = "Select a subject.";
    if (message.trim().length < 15) next.message = "Please add a little more detail.";
    if (!consent) next.consent = "Please confirm that you understand this is a demonstration.";
    return next;
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setStatus("error");
      window.setTimeout(() => {
        document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      }, 50);
      return;
    }

    setStatus("submitting");
    await new Promise((resolve) => window.setTimeout(resolve, 900));
    const ref = createReference("MSG");
    saveDemoSubmission("contact", ref, {
      fullName,
      organisation,
      email,
      phone,
      subject,
      message,
      consent,
    });
    setStatus("idle");
    setReference(ref);
  };

  if (reference) {
    return (
      <DemoSuccess
        tone="light"
        title="Message captured"
        reference={reference}
        summary={[
          { label: "Contact", value: fullName },
          { label: "Subject", value: subject },
        ]}
        links={[
          { label: "Return home", href: "/" },
          { label: "Equipment catalogue", href: "/equipment" },
        ]}
      />
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <div className="flex items-center justify-between border-b border-charcoal/15 pb-3">
        <h2 className="font-display text-[1.4rem] font-medium tracking-[-0.03em] text-charcoal">
          Send a message
        </h2>
        <span className="text-sm text-charcoal/70">* Required</span>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          name="contact-full-name"
          label="Full name"
          value={fullName}
          onChange={setFullName}
          error={errors.fullName}
          autoComplete="name"
          required
          tone="light"
        />
        <TextField
          name="contact-organisation"
          label="Organisation"
          value={organisation}
          onChange={setOrganisation}
          autoComplete="organization"
          optional
          tone="light"
        />
        <TextField
          name="contact-email"
          label="Email"
          type="email"
          inputMode="email"
          value={email}
          onChange={setEmail}
          error={errors.email}
          autoComplete="email"
          required
          tone="light"
        />
        <TextField
          name="contact-phone"
          label="Phone"
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={setPhone}
          error={errors.phone}
          autoComplete="tel"
          required
          tone="light"
        />
      </div>
      <SelectField
        name="contact-subject"
        label="Subject"
        value={subject}
        onChange={setSubject}
        error={errors.subject}
        options={subjects}
        required
        tone="light"
      />
      <TextAreaField
        name="contact-message"
        label="Message"
        value={message}
        onChange={setMessage}
        error={errors.message}
        placeholder="How can the team help?"
        required
        rows={5}
        tone="light"
      />
      <CheckboxField
        name="contact-consent"
        label="I understand this form demonstrates the enquiry experience. The message is captured in this browser only and is not emailed or stored on a server."
        checked={consent}
        onChange={setConsent}
        error={errors.consent}
        required
        tone="light"
      />

      {status === "error" && (
        <FormStatus status="error" message="Please review the highlighted fields." />
      )}
      {status === "submitting" && <FormStatus status="submitting" />}

      <div className="flex flex-col gap-4 border-t border-charcoal/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-sm leading-relaxed text-charcoal/60">
          Demonstration form. No email delivery or server storage occurs.
        </p>
        <Button type="submit" variant="light" disabled={status === "submitting"}>
          {status === "submitting" ? "Capturing message…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}
