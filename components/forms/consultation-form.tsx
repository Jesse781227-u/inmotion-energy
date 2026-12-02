"use client";

import { useEffect, useState } from "react";
import {
  CheckboxField,
  FileField,
  FormStatus,
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/forms/form-fields";
import { DemoSuccess } from "@/components/forms/demo-success";
import { Button } from "@/components/ui/button";
import { createReference, isValidEmail, isValidPhone } from "@/lib/utils";
import { saveDemoSubmission } from "@/lib/demo-storage";

const enquiryTypes = [
  "Asset Development",
  "Exploration",
  "Oil & Gas Services",
  "Equipment Procurement",
  "Partnerships",
  "General Enquiries",
] as const;

type Errors = Partial<
  Record<
    "fullName" | "organisation" | "email" | "phone" | "enquiryType" | "requirements" | "consent" | "file",
    string
  >
>;

export function ConsultationForm() {
  const [fullName, setFullName] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [enquiryType, setEnquiryType] = useState("");
  const [requirements, setRequirements] = useState("");
  const [message, setMessage] = useState("");
  const [file, setFile] = useState<File | null>(null);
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
    if (organisation.trim().length < 2)
      next.organisation = "Please enter your organisation.";
    if (!isValidEmail(email)) next.email = "Enter a valid business email address.";
    if (!isValidPhone(phone)) next.phone = "Enter a valid telephone number.";
    if (!enquiryType) next.enquiryType = "Select the type of enquiry.";
    if (requirements.trim().length < 20)
      next.requirements = "Please describe the requirement in at least 20 characters.";
    if (!consent)
      next.consent = "Please confirm that you understand this is a demonstration.";
    if (file) {
      const allowed = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
      if (!allowed.includes(file.type))
        next.file = "Attach a PDF, DOC or DOCX file.";
      if (file.size > 5 * 1024 * 1024)
        next.file = "The attachment must be 5 MB or smaller.";
    }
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
    await new Promise((resolve) => window.setTimeout(resolve, 1000));

    const ref = createReference("CON");
    saveDemoSubmission("consultation", ref, {
      fullName,
      organisation,
      email,
      phone,
      enquiryType,
      requirements,
      message,
      attachment: file?.name ?? "",
      consent,
    });

    setStatus("idle");
    setReference(ref);
  };

  if (reference) {
    return (
      <DemoSuccess
        title="Consultation enquiry captured"
        reference={reference}
        summary={[
          { label: "Contact", value: fullName },
          { label: "Organisation", value: organisation },
          { label: "Enquiry type", value: enquiryType },
          { label: "Attachment", value: file?.name ?? "None" },
        ]}
        links={[
          { label: "Return home", href: "/" },
          { label: "Explore projects", href: "/projects" },
        ]}
      />
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-7">
      <div className="flex items-center justify-between border-b border-bone/15 pb-3">
        <h2 className="font-display text-[1.4rem] font-medium tracking-[-0.03em] text-bone">
          Business enquiry
        </h2>
        <span className="text-sm text-bone/65">* Required</span>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          name="full-name"
          label="Full name"
          value={fullName}
          onChange={setFullName}
          error={errors.fullName}
          autoComplete="name"
          required
        />
        <TextField
          name="organisation"
          label="Organisation"
          value={organisation}
          onChange={setOrganisation}
          error={errors.organisation}
          autoComplete="organization"
          required
        />
        <TextField
          name="business-email"
          label="Business email"
          type="email"
          inputMode="email"
          value={email}
          onChange={setEmail}
          error={errors.email}
          autoComplete="email"
          required
        />
        <TextField
          name="telephone"
          label="Phone"
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={setPhone}
          error={errors.phone}
          autoComplete="tel"
          required
        />
      </div>
      <SelectField
        name="enquiry-type"
        label="Enquiry type"
        value={enquiryType}
        onChange={setEnquiryType}
        error={errors.enquiryType}
        options={enquiryTypes}
        required
      />
      <TextAreaField
        name="project-requirements"
        label="Project requirements"
        value={requirements}
        onChange={setRequirements}
        error={errors.requirements}
        placeholder="Describe the opportunity, asset, scope or requirement — including location, stage and any key constraints."
        hint="A short paragraph is enough to frame the conversation."
        required
        rows={5}
      />
      <TextAreaField
        name="message"
        label="Message"
        value={message}
        onChange={setMessage}
        placeholder="Anything else the team should know"
        optional
        rows={3}
      />
      <FileField
        name="attachment"
        label="Attachment"
        file={file}
        onChange={setFile}
        error={errors.file}
        hint="PDF, DOC or DOCX · maximum 5 MB. The file is not uploaded in this demonstration."
      />
      <CheckboxField
        name="consent"
        label="I understand this is a frontend demonstration. My enquiry is captured in this browser only; it is not emailed, stored on a server or sent to Inmotion Energy."
        checked={consent}
        onChange={setConsent}
        error={errors.consent}
        required
      />

      {status === "error" && (
        <FormStatus status="error" message="Please review the highlighted fields and submit again." />
      )}
      {status === "submitting" && <FormStatus status="submitting" />}

      <div className="flex flex-col gap-4 border-t border-bone/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-sm leading-relaxed text-bone/60">
          Typical response framing: project stage, technical scope, commercial model
          and timing.
        </p>
        <Button type="submit" size="lg" disabled={status === "submitting"}>
          {status === "submitting" ? "Capturing enquiry…" : "Submit consultation enquiry"}
        </Button>
      </div>
    </form>
  );
}
