"use client";

import { useSearchParams } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type RefObject,
} from "react";

/**
 * Booking enquiry form.
 *
 * Honest by design: there is no backend yet, so the form validates the
 * enquiry and prepares a clean, copyable summary. When contact details
 * are filled in content/site.ts, "Send via WhatsApp" / "Send via Email" /
 * "Call us" actions appear automatically with the summary pre-filled.
 * Until then the summary itself is the deliverable — the copy says so
 * plainly instead of pretending the enquiry was sent.
 *
 * Service options come from getBookableServices() (lib/content) via the
 * booking page, so gated services never appear in the dropdown.
 *
 * Class hooks for globals.css (existing conventions kept):
 *   .enquiry-form, .form-row, .field-error, .form-note,
 *   .form-success, .form-success-actions, .form-copy-status
 */

export interface EnquiryFormProps {
  siteName: string;
  /** Live, bookable services: { id, label } from getBookableServices(). */
  services: { id: string; label: string }[];
  contact: {
    phone: string;
    whatsapp: string;
    email: string;
  };
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  area: string;
  property: string;
  date: string;
  message: string;
}

type FieldName = keyof FormState;
type FormErrors = Partial<Record<FieldName, string>>;

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  service: "",
  area: "",
  property: "Apartment",
  date: "",
  message: "",
};

const propertyTypes = ["Studio", "Apartment", "Townhouse", "Villa"];

/** Digits, spaces and one leading +; 7–15 digits (ITU E.164 range). */
function isValidPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!/^\+?[\d ]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "").length;
  return digits >= 7 && digits <= 15;
}

function todayIso(): string {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export function EnquiryForm({ siteName, services, contact }: EnquiryFormProps) {
  // Homepage booking bar arrives as ?service=…&area=… and pre-fills here.
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") ?? "";
  const initialArea = searchParams.get("area") ?? "";
  const [form, setForm] = useState<FormState>({
    ...initialState,
    // Only accept a service that is actually bookable right now.
    service: services.some((service) => service.label === initialService)
      ? initialService
      : "",
    area: initialArea.slice(0, 80),
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [summary, setSummary] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<
    "idle" | "copied" | "failed"
  >("idle");
  const [minDate, setMinDate] = useState<string | undefined>(undefined);

  const fieldRefs = useRef<
    Partial<Record<FieldName, RefObject<HTMLElement | null>>>
  >({});
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  // Set after mount so server/client markup never disagree on "today".
  useEffect(() => {
    setMinDate(todayIso());
  }, []);

  useEffect(() => {
    if (summary) successHeadingRef.current?.focus();
  }, [summary]);

  function registerRef(field: FieldName) {
    return (element: HTMLElement | null) => {
      fieldRefs.current[field] = { current: element };
    };
  }

  function update(field: FieldName, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!isValidPhone(form.phone))
      next.phone =
        "Please enter a valid phone number (7–15 digits, spaces and a leading + are fine).";
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "Please enter a valid email address.";
    if (!form.service) next.service = "Please choose a service.";
    if (!form.area.trim()) next.area = "Please enter your area in Dubai.";
    if (form.date && form.date < todayIso())
      next.date = "Please choose a date from today onwards.";
    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    const firstError = (Object.keys(nextErrors) as FieldName[])[0];
    if (firstError) {
      fieldRefs.current[firstError]?.current?.focus();
      return;
    }

    const lines = [
      `Cleaning enquiry — ${siteName}`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      `Service: ${form.service}`,
      `Area: ${form.area.trim()}`,
      `Property: ${form.property}`,
      form.date ? `Preferred date: ${form.date}` : null,
      form.message.trim() ? `Details: ${form.message.trim()}` : null,
    ].filter((line): line is string => line !== null);

    setCopyStatus("idle");
    setSummary(lines.join("\n"));
  }

  async function copySummary() {
    if (!summary) return;
    try {
      await navigator.clipboard.writeText(summary);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  }

  if (summary) {
    const hasDirectChannel = Boolean(
      contact.whatsapp || contact.email || contact.phone,
    );
    return (
      <div className="form-success">
        <h2 ref={successHeadingRef} tabIndex={-1}>
          Your enquiry is ready
        </h2>
        <p>
          {hasDirectChannel
            ? "Send the summary below to request a written quote based on your home, its condition and the scope you need."
            : "Here is your enquiry, written up and ready to send. Copy it below — when you contact us, paste it in to request your written quote."}
        </p>
        <pre>{summary}</pre>
        <div className="form-success-actions">
          {contact.whatsapp && (
            <a
              className="button button-primary"
              href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(summary)}`}
              target="_blank"
              rel="noreferrer"
            >
              Send via WhatsApp
            </a>
          )}
          {contact.email && (
            <a
              className="button button-secondary"
              href={`mailto:${contact.email}?subject=${encodeURIComponent("Cleaning enquiry")}&body=${encodeURIComponent(summary)}`}
            >
              Send via Email
            </a>
          )}
          {contact.phone && (
            <a
              className="button button-secondary"
              href={`tel:${contact.phone.replace(/[\s-]/g, "")}`}
            >
              Call {contact.phone}
            </a>
          )}
          <button
            type="button"
            className="button button-secondary"
            onClick={copySummary}
          >
            {copyStatus === "copied" ? "Copied ✓" : "Copy Enquiry"}
          </button>
          <button
            type="button"
            className="button button-ghost"
            onClick={() => setSummary(null)}
          >
            Edit Details
          </button>
          <button
            type="button"
            className="button button-ghost"
            onClick={() => {
              setSummary(null);
              setForm(initialState);
              setErrors({});
              setCopyStatus("idle");
            }}
          >
            New Enquiry
          </button>
        </div>
        <p className="form-copy-status" role="status" aria-live="polite">
          {copyStatus === "copied" &&
            "Copied — paste it into WhatsApp, email or a message to us."}
          {copyStatus === "failed" &&
            "Copying did not work in this browser. Please select the text above and copy it manually."}
        </p>
      </div>
    );
  }

  function fieldError(field: FieldName) {
    return errors[field] ? (
      <span className="field-error" id={`enquiry-${field}-error`}>
        {errors[field]}
      </span>
    ) : null;
  }

  function describedBy(field: FieldName) {
    return errors[field] ? `enquiry-${field}-error` : undefined;
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label htmlFor="enquiry-name">
          Your name *
          <input
            id="enquiry-name"
            ref={registerRef("name")}
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            autoComplete="name"
            placeholder="e.g. Sara Ahmed"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
          />
          {fieldError("name")}
        </label>
        <label htmlFor="enquiry-phone">
          Phone / WhatsApp *
          <input
            id="enquiry-phone"
            ref={registerRef("phone")}
            type="tel"
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
            autoComplete="tel"
            placeholder="+971 50 000 0000"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy("phone")}
          />
          {fieldError("phone")}
        </label>
      </div>
      <div className="form-row">
        <label htmlFor="enquiry-email">
          Email
          <input
            id="enquiry-email"
            ref={registerRef("email")}
            type="email"
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
          />
          {fieldError("email")}
        </label>
        <label htmlFor="enquiry-area">
          Area in Dubai *
          <input
            id="enquiry-area"
            ref={registerRef("area")}
            value={form.area}
            onChange={(event) => update("area", event.target.value)}
            autoComplete="address-level2"
            placeholder="e.g. Dubai Marina"
            aria-invalid={Boolean(errors.area)}
            aria-describedby={describedBy("area")}
          />
          {fieldError("area")}
        </label>
      </div>
      <div className="form-row">
        <label htmlFor="enquiry-service">
          Service *
          <select
            id="enquiry-service"
            ref={registerRef("service")}
            value={form.service}
            onChange={(event) => update("service", event.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={describedBy("service")}
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.id} value={service.label}>
                {service.label}
              </option>
            ))}
            <option value="Other / not sure">Other / not sure</option>
          </select>
          {fieldError("service")}
        </label>
        <label htmlFor="enquiry-property">
          Property type
          <select
            id="enquiry-property"
            ref={registerRef("property")}
            value={form.property}
            onChange={(event) => update("property", event.target.value)}
          >
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label htmlFor="enquiry-date">
        Preferred date
        <input
          id="enquiry-date"
          ref={registerRef("date")}
          type="date"
          value={form.date}
          min={minDate}
          onChange={(event) => update("date", event.target.value)}
          aria-invalid={Boolean(errors.date)}
          aria-describedby={describedBy("date")}
        />
        {fieldError("date")}
      </label>
      <label htmlFor="enquiry-message">
        Anything we should know?
        <textarea
          id="enquiry-message"
          ref={registerRef("message")}
          rows={4}
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          placeholder="Bedrooms, bathrooms, furnished or empty, pets, deadline…"
        />
      </label>
      <button type="submit" className="button button-primary button-large">
        Prepare My Enquiry
      </button>
      <p className="form-note">
        No obligation. This prepares a written summary of your enquiry to
        send to us; ask for your quote to be confirmed in writing before
        anything is booked.
      </p>
    </form>
  );
}
