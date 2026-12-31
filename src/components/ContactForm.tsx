"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { contactSchema, type ContactFormData } from "@/lib/contact-schema";
import { siteContent } from "@/content/site";

type ContactFields = Pick<ContactFormData, "name" | "company" | "email" | "phone" | "service" | "message">;
type ErrorFields = Partial<Record<keyof ContactFormData, string>>;

const emptyFields: ContactFields = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "other",
  message: "",
};

export function ContactForm() {
  const [fields, setFields] = useState<ContactFields>(emptyFields);
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<ErrorFields>({});
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [pending, setPending] = useState(false);

  function updateField<K extends keyof ContactFields>(field: K, value: ContactFields[K]) {
    setFields((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus("idle");
    setMessage("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setStatus("idle");
    setMessage("");
    const formData = {
      ...fields,
      privacyConsent: consent,
      website: honeypot,
    };
    const validation = contactSchema.safeParse(formData);

    if (!validation.success) {
      const fieldErrors: ErrorFields = {};
      for (const [field, fieldMessages] of Object.entries(validation.error.flatten().fieldErrors)) {
        if (fieldMessages?.[0]) fieldErrors[field as keyof ContactFormData] = fieldMessages[0];
      }
      setErrors(fieldErrors);
      setMessage("Please correct the highlighted fields.");
      setStatus("error");
      setPending(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });
      const result = (await response.json()) as {
        message?: string;
        errors?: Record<string, string[] | undefined>;
      };

      if (!response.ok) {
        const fieldErrors: ErrorFields = {};
        for (const [field, fieldMessages] of Object.entries(result.errors ?? {})) {
          if (fieldMessages?.[0]) fieldErrors[field as keyof ContactFormData] = fieldMessages[0];
        }
        setErrors(fieldErrors);
        setMessage(result.message ?? "Your enquiry could not be submitted. Please review the form and try again.");
        setStatus("error");
        return;
      }

      setMessage(result.message ?? "The form request was accepted.");
      setStatus("success");
      setFields(emptyFields);
      setConsent(false);
      setHoneypot("");
    } catch {
      setMessage("The enquiry service could not be reached. Please try again later.");
      setStatus("error");
    } finally {
      setPending(false);
    }
  }

  function fieldError(field: keyof ContactFormData) {
    const error = errors[field];
    return error ? <p id={`${field}-error`} className="form-feedback mt-1 text-sm font-medium text-brand-error">{error}</p> : null;
  }

  return (
    <div>
      {siteContent.mode === "demo" && (
        <div className="mb-6 rounded-xl border border-brand-secondary/40 bg-brand-cta-text/35 p-4 text-sm leading-relaxed text-brand-primary">
          <strong>DEMO ONLY:</strong> Do not enter real personal, financial, or confidential information. Submissions are validated but are not sent or stored.
        </div>
      )}

      <form method="post" action="/api/contact" onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-semibold text-brand-text">Name <span aria-hidden="true">*</span></label>
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              value={fields.name}
              onChange={(event) => updateField("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className="mt-1.5 min-h-11 w-full rounded-lg border border-brand-secondary/40 bg-white px-3 text-brand-text transition-colors focus:border-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            />
            {fieldError("name")}
          </div>
          <div>
            <label htmlFor="contact-company" className="block text-sm font-semibold text-brand-text">Business name <span className="font-normal text-brand-secondary-text">(optional)</span></label>
            <input
              id="contact-company"
              name="company"
              autoComplete="organization"
              maxLength={120}
              value={fields.company}
              onChange={(event) => updateField("company", event.target.value)}
              aria-invalid={Boolean(errors.company)}
              aria-describedby={errors.company ? "company-error" : undefined}
              className="mt-1.5 min-h-11 w-full rounded-lg border border-brand-secondary/40 bg-white px-3 text-brand-text transition-colors focus:border-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            />
            {fieldError("company")}
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-sm font-semibold text-brand-text">Email address <span aria-hidden="true">*</span></label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              placeholder="you@example.com"
              value={fields.email}
              onChange={(event) => updateField("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="mt-1.5 min-h-11 w-full rounded-lg border border-brand-secondary/40 bg-white px-3 text-brand-text placeholder:text-brand-secondary-text/70 focus:border-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            />
            {fieldError("email")}
          </div>
          <div>
            <label htmlFor="contact-phone" className="block text-sm font-semibold text-brand-text">Phone <span className="font-normal text-brand-secondary-text">(optional)</span></label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={30}
              value={fields.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              className="mt-1.5 min-h-11 w-full rounded-lg border border-brand-secondary/40 bg-white px-3 text-brand-text focus:border-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
            />
            {fieldError("phone")}
          </div>
        </div>

        <div>
          <label htmlFor="contact-service" className="block text-sm font-semibold text-brand-text">What would you like to discuss? <span aria-hidden="true">*</span></label>
          <select
            id="contact-service"
            name="service"
            value={fields.service}
            onChange={(event) => updateField("service", event.target.value as ContactFields["service"])}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "service-error" : undefined}
            className="mt-1.5 min-h-11 w-full rounded-lg border border-brand-secondary/40 bg-white px-3 text-brand-text focus:border-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            {siteContent.services.map((service) => <option key={service.slug} value={service.slug}>{service.title}</option>)}
            <option value="other">Something else / not sure</option>
          </select>
          {fieldError("service")}
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-sm font-semibold text-brand-text">How can we help? <span aria-hidden="true">*</span></label>
          <textarea
            id="contact-message"
            name="message"
            required
            minLength={20}
            maxLength={2000}
            rows={5}
            value={fields.message}
            onChange={(event) => updateField("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : "message-hint"}
            className="mt-1.5 w-full rounded-lg border border-brand-secondary/40 bg-white px-3 py-2 text-brand-text focus:border-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          />
          <p id="message-hint" className="mt-1 text-xs text-brand-secondary-text">Do not include account numbers, tax identifiers, documents, or other sensitive information.</p>
          {fieldError("message")}
        </div>

        <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field blank</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>

        <div>
          <label className="flex items-start gap-3 text-sm leading-relaxed text-brand-text">
            <input
              name="privacyConsent"
              type="checkbox"
              required
              checked={consent}
              onChange={(event) => {
                setConsent(event.target.checked);
                setErrors((current) => ({ ...current, privacyConsent: undefined }));
              }}
              aria-invalid={Boolean(errors.privacyConsent)}
              aria-describedby={errors.privacyConsent ? "privacyConsent-error" : undefined}
              className="mt-1 h-4 w-4 shrink-0 accent-brand-primary"
            />
            <span>
              I have read the{" "}
              <Link href="/privacy-policy" className="font-semibold underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-brand-primary">
                {siteContent.mode === "demo" ? "demo privacy notice" : "privacy policy"}
              </Link>
              . <span aria-hidden="true">*</span>
            </span>
          </label>
          {fieldError("privacyConsent")}
        </div>

        {message && (
          <p role={status === "error" ? "alert" : "status"} aria-live={status === "error" ? "assertive" : "polite"} className={`form-feedback rounded-lg p-4 text-sm font-medium ${status === "error" ? "bg-brand-error/10 text-brand-error" : "bg-brand-success/10 text-brand-success"}`}>
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-brand-primary px-5 py-3 text-sm font-bold text-brand-cta-text transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary disabled:cursor-wait disabled:opacity-60 sm:w-auto"
        >
          {pending ? "Submitting..." : siteContent.mode === "demo" ? "Submit demo enquiry" : "Send enquiry"}
        </button>
      </form>
    </div>
  );
}
