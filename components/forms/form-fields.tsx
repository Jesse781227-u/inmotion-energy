"use client";

import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "dark" | "light";

function FieldShell({
  id,
  label,
  required,
  optional,
  error,
  hint,
  tone,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  hint?: string;
  tone: Tone;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label
          htmlFor={id}
          className={cn(
            "text-sm",
            tone === "dark" ? "text-bone/60" : "text-charcoal/75",
          )}
        >
          {label}
          {required && <span className="ml-1 text-orange">*</span>}
          {optional && <span> (optional)</span>}
        </label>
      </div>
      <div className="mt-2">{children}</div>
      {hint && !error && (
        <p
          className={cn(
            "mt-2 text-sm leading-relaxed",
            tone === "dark" ? "text-bone/60" : "text-charcoal/75",
          )}
        >
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm leading-relaxed text-crimson">
          {error}
        </p>
      )}
    </div>
  );
}

const inputBase =
  "w-full border-0 border-b bg-transparent px-0 py-3 text-base outline-none transition-colors placeholder:text-current/30 focus:ring-0";

const inputTone = {
  dark: "border-bone/20 text-bone placeholder:text-bone/50 focus:border-orange",
  light: "border-charcoal/25 text-charcoal placeholder:text-charcoal/75 focus:border-crimson",
};

export type FieldProps = {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  hint?: string;
  placeholder?: string;
  required?: boolean;
  optional?: boolean;
  tone?: Tone;
  autoComplete?: string;
  type?: "text" | "email" | "tel" | "number";
  inputMode?: "text" | "email" | "tel" | "numeric";
  disabled?: boolean;
};

export function TextField({
  name,
  label,
  value,
  onChange,
  onBlur,
  error,
  hint,
  placeholder,
  required,
  optional,
  tone = "dark",
  autoComplete,
  type = "text",
  inputMode,
  disabled,
}: FieldProps) {
  const generated = useId();
  const id = `field-${name}-${generated}`;
  return (
    <FieldShell
      id={id}
      label={label}
      required={required}
      optional={optional}
      error={error}
      hint={hint}
      tone={tone}
    >
      <input
        id={id}
        name={name}
        type={type}
        inputMode={inputMode}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(inputBase, inputTone[tone], error && "border-crimson")}
      />
    </FieldShell>
  );
}

export function TextAreaField({
  name,
  label,
  value,
  onChange,
  onBlur,
  error,
  hint,
  placeholder,
  required,
  optional,
  tone = "dark",
  rows = 4,
}: FieldProps & { rows?: number }) {
  const generated = useId();
  const id = `field-${name}-${generated}`;
  return (
    <FieldShell
      id={id}
      label={label}
      required={required}
      optional={optional}
      error={error}
      hint={hint}
      tone={tone}
    >
      <textarea
        id={id}
        name={name}
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(inputBase, inputTone[tone], "resize-y", error && "border-crimson")}
      />
    </FieldShell>
  );
}

export function SelectField({
  name,
  label,
  value,
  onChange,
  onBlur,
  error,
  hint,
  required,
  optional,
  tone = "dark",
  options,
  placeholder = "Select an option",
}: FieldProps & { options: readonly string[]; placeholder?: string }) {
  const generated = useId();
  const id = `field-${name}-${generated}`;
  return (
    <FieldShell
      id={id}
      label={label}
      required={required}
      optional={optional}
      error={error}
      hint={hint}
      tone={tone}
    >
      <select
        id={id}
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          inputBase,
          inputTone[tone],
          "appearance-none pr-8",
          tone === "dark" ? "bg-ink" : "bg-paper",
          error && "border-crimson",
        )}
        style={{
          backgroundPosition: "right 0.25rem center",
          backgroundRepeat: "no-repeat",
          backgroundSize: "12px 8px",
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23F97316' stroke-width='1.2'/%3E%3C/svg%3E\")",
        }}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

export function CheckboxField({
  name,
  label,
  checked,
  onChange,
  error,
  required,
  tone = "dark",
  children,
}: {
  name: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
  required?: boolean;
  tone?: Tone;
  children?: ReactNode;
}) {
  const generated = useId();
  const id = `field-${name}-${generated}`;
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={id}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 h-4 w-4 shrink-0 accent-orange"
        />
        <label
          htmlFor={id}
          className={cn(
            "text-sm leading-relaxed",
            tone === "dark" ? "text-bone/65" : "text-charcoal/65",
          )}
        >
          {label}
          {children}
        </label>
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-crimson">
          {error}
        </p>
      )}
    </div>
  );
}

export function FileField({
  name,
  label,
  file,
  onChange,
  error,
  hint,
  tone = "dark",
}: {
  name: string;
  label: string;
  file: File | null;
  onChange: (file: File | null) => void;
  error?: string;
  hint?: string;
  tone?: Tone;
}) {
  const generated = useId();
  const id = `field-${name}-${generated}`;
  return (
    <FieldShell id={id} label={label} optional error={error} hint={hint} tone={tone}>
      <label
        htmlFor={id}
        className={cn(
          "flex cursor-pointer items-center justify-between gap-4 border border-dashed px-4 py-4 transition-colors",
          tone === "dark"
            ? "border-bone/20 text-bone/65 hover:border-orange"
            : "border-charcoal/25 text-charcoal/65 hover:border-crimson",
        )}
      >
        <span className="text-base">
          {file ? file.name : "Attach a project brief (PDF or DOCX, max 5 MB)"}
        </span>
        <span className="text-sm">Browse</span>
        <input
          id={id}
          name={name}
          type="file"
          accept=".pdf,.doc,.docx"
          className="sr-only"
          onChange={(event) => onChange(event.target.files?.[0] ?? null)}
        />
      </label>
      {file && (
        <button
          type="button"
          onClick={() => onChange(null)}
          className="mt-2 text-sm text-crimson"
        >
          Remove file
        </button>
      )}
    </FieldShell>
  );
}

export function FormStatus({
  status,
  message,
}: {
  status: "idle" | "submitting" | "error";
  message?: string;
}) {
  if (status === "idle") return null;
  return (
    <p
      role="status"
      aria-live="polite"
      className={cn(
        "flex items-center gap-2 border px-4 py-3 text-sm",
        status === "submitting"
          ? "border-bone/15 text-bone/65"
          : "border-crimson/40 text-crimson",
      )}
    >
      {status === "submitting" ? (
        <>
          <span
            aria-hidden="true"
            className="h-2 w-2 animate-pulse rounded-full bg-orange"
          />
          Validating and capturing your demonstration enquiry…
        </>
      ) : (
        message
      )}
    </p>
  );
}
