"use client";
import { useEffect, useRef, useState } from "react";
import { Minus } from "lucide-react";
import { useEnquiry } from "@/components/providers/enquiry-provider";
import {
  CheckboxField,
  FormStatus,
  TextAreaField,
  TextField,
} from "@/components/forms/form-fields";
import { DemoSuccess } from "@/components/forms/demo-success";
import { Button } from "@/components/ui/button";
import { createReference, isValidEmail, isValidPhone } from "@/lib/utils";
import { saveDemoSubmission } from "@/lib/demo-storage";
import { company } from "@/lib/data/company";

type Errors = Partial<
  Record<
    | "fullName"
    | "company"
    | "email"
    | "phone"
    | "equipment"
    | "quantity"
    | "deliveryLocation"
    | "consent",
    string
  >
>;

export function QuotationForm() {
  const { items, hydrated, updateItem, removeItem, clear } = useEnquiry();
  const seeded = useRef(false);

  const [fullName, setFullName] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [equipment, setEquipment] = useState("");
  const [quantity, setQuantity] = useState("");
  const [deliveryLocation, setDeliveryLocation] = useState("");
  const [specifications, setSpecifications] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [reference, setReference] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{ label: string; value: string }[]>([]);

  useEffect(() => {
    if (!hydrated || seeded.current || items.length === 0) return;
    seeded.current = true;
    setEquipment(items.map((item) => `${item.name} (qty ${item.quantity || "1"})`).join(", "));
    setQuantity(items.map((item) => item.quantity || "1").join(", "));
  }, [hydrated, items]);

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
      next.company = "Please enter your organisation.";
    if (!isValidEmail(email)) next.email = "Enter a valid business email address.";
    if (!isValidPhone(phone)) next.phone = "Enter a valid telephone number.";
    if (equipment.trim().length < 3)
      next.equipment = "Add at least one item or describe the equipment required.";
    if (quantity.trim().length < 1)
      next.quantity = "Provide a quantity or estimated requirement.";
    if (deliveryLocation.trim().length < 2)
      next.deliveryLocation = "Provide a delivery location.";
    if (!consent)
      next.consent = "Please confirm that you understand this is a demonstration.";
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

    const ref = createReference("QUO");
    const summary = [
      { label: "Contact", value: fullName },
      { label: "Organisation", value: organisation },
      { label: "Equipment", value: equipment },
      { label: "Delivery", value: deliveryLocation },
    ];

    saveDemoSubmission("equipment-quotation", ref, {
      fullName,
      organisation,
      email,
      phone,
      equipment,
      quantity,
      deliveryLocation,
      specifications,
      message,
      items: items.map((item) => `${item.name} x${item.quantity}`).join("; "),
    });

    setSubmittedSummary(summary);
    setReference(ref);
    setStatus("idle");
    clear();
  };

  if (reference) {
    return (
      <DemoSuccess
        title="Quotation enquiry captured"
        reference={reference}
        summary={submittedSummary}
        links={[
          { label: "Back to catalogue", href: "/equipment" },
          { label: "Return home", href: "/" },
        ]}
      />
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-7">
      <div className="flex items-center justify-between border-b border-bone/15 pb-3">
        <h2 className="font-display text-[1.4rem] font-medium tracking-[-0.03em] text-bone">
          Enquiry details
        </h2>
        <span className="text-sm text-bone/65">* Required</span>
      </div>

      {items.length > 0 && (
        <div className="border border-bone/15 bg-bone/[0.03] p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-orange">
              Equipment list · {items.length}
            </p>
            <button
              type="button"
              onClick={clear}
              className="text-sm text-bone/60 hover:text-crimson"
            >
              Clear all
            </button>
          </div>
          <ul className="mt-3 divide-y divide-bone/10">
            {items.map((item) => (
              <li key={item.slug} className="flex items-center gap-3 py-2.5">
                <span className="flex-1 text-base text-bone/70">{item.name}</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={item.quantity}
                  onChange={(event) => updateItem(item.slug, { quantity: event.target.value })}
                  aria-label={`Quantity for ${item.name}`}
                  className="w-16 border border-bone/15 bg-transparent px-2 py-1 text-sm text-bone focus:border-orange focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => removeItem(item.slug)}
                  aria-label={`Remove ${item.name}`}
                  className="p-1 text-bone/60 hover:text-crimson"
                >
                  <Minus aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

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
          label="Company / organisation"
          value={organisation}
          onChange={setOrganisation}
          error={errors.company}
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
          label="Telephone"
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={setPhone}
          error={errors.phone}
          autoComplete="tel"
          required
        />
      </div>
      <TextAreaField
        name="equipment"
        label="Equipment of interest"
        value={equipment}
        onChange={setEquipment}
        error={errors.equipment}
        placeholder="Product name, model or a description of the equipment scope"
        hint="You can add multiple products from the catalogue or describe the requirement here."
        required
        rows={3}
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          name="quantity"
          label="Quantity / estimated requirement"
          value={quantity}
          onChange={setQuantity}
          error={errors.quantity}
          placeholder="e.g. 4 units, or 12-month supply"
          required
        />
        <TextField
          name="delivery-location"
          label="Delivery location"
          value={deliveryLocation}
          onChange={setDeliveryLocation}
          error={errors.deliveryLocation}
          placeholder="City, state or field location"
          required
        />
      </div>
      <TextAreaField
        name="specifications"
        label="Additional specifications"
        value={specifications}
        onChange={setSpecifications}
        placeholder="Standards, pressure class, material, certification or schedule requirements"
        optional
        rows={3}
      />
      <TextAreaField
        name="message"
        label="Message"
        value={message}
        onChange={setMessage}
        placeholder="Anything else the procurement or technical team should know"
        optional
        rows={3}
      />
      <CheckboxField
        name="consent"
        label="I understand this is a demonstration quotation workflow. My enquiry is captured in this browser only and is not emailed, stored on a server or sent to Inmotion Energy."
        checked={consent}
        onChange={setConsent}
        error={errors.consent}
        required
      />

      {status === "error" && (
        <FormStatus status="error" message="Please check the highlighted fields and try again." />
      )}
      {status === "submitting" && <FormStatus status="submitting" />}

      <div className="flex flex-col gap-4 border-t border-bone/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-sm leading-relaxed text-bone/60">
          Demonstration only. No order, payment, email delivery or supplier
          commitment is created.
        </p>
        <Button type="submit" size="lg" disabled={status === "submitting"}>
          {status === "submitting" ? "Capturing enquiry…" : "Submit quotation enquiry"}
        </Button>
      </div>
    </form>
  );
}
