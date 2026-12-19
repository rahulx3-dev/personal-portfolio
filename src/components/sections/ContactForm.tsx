"use client";

import { useState, type FormEvent } from "react";
import { FormField } from "@/components/ui/FormField";
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormField,
  type ContactFormValues,
} from "@/lib/validation";

interface ContactFormProps {
  recipientEmail?: string;
}

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const INPUT_CLASS =
  "w-full border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

export function ContactForm({ recipientEmail }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<"idle" | "validated_not_connected">(
    "idle"
  );

  const cleanRecipient = recipientEmail?.trim() || "";

  const handleChange = (field: ContactFormField, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (status !== "idle") {
      setStatus("idle");
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (honeypot.trim()) {
      return;
    }

    const result = validateContactForm(values);
    if (!result.isValid) {
      setErrors(result.errors);
      setStatus("idle");
      return;
    }

    setErrors({});
    setStatus("validated_not_connected");
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(values.subject.trim());
    const body = encodeURIComponent(
      `From: ${values.name.trim()} (${values.email.trim()})\n\n${values.message.trim()}`
    );
    return `mailto:${cleanRecipient}?subject=${subject}&body=${body}`;
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 border border-border bg-surface p-6"
    >
      <div className="border border-border bg-background p-3 text-xs leading-5 text-muted-foreground">
        Automated form delivery is not yet connected to an email provider.
        Submitting validates your message locally without sending an email.
      </div>

      {/* Honeypot field for spam protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField id="contact-name" label="Name" error={errors.name} required>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={`${INPUT_CLASS} h-10`}
          />
        </FormField>

        <FormField
          id="contact-email"
          label="Email"
          error={errors.email}
          required
        >
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={`${INPUT_CLASS} h-10`}
          />
        </FormField>
      </div>

      <FormField
        id="contact-subject"
        label="Subject"
        error={errors.subject}
        required
      >
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={values.subject}
          onChange={(e) => handleChange("subject", e.target.value)}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={
            errors.subject ? "contact-subject-error" : undefined
          }
          className={`${INPUT_CLASS} h-10`}
        />
      </FormField>

      <FormField
        id="contact-message"
        label="Message"
        error={errors.message}
        required
      >
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          className={INPUT_CLASS}
        />
      </FormField>

      {status === "validated_not_connected" && (
        <div
          role="status"
          className="space-y-2 border border-border bg-background p-4 text-sm text-foreground"
        >
          <p className="font-medium">
            Form input is valid, but email delivery is not connected yet.
          </p>
          <p className="text-muted-foreground">
            {cleanRecipient
              ? "No message was sent automatically. You can send this message directly using your email client:"
              : "No message was sent, and no direct email address is configured in the site data yet."}
          </p>
          {cleanRecipient && (
            <a
              href={buildMailtoHref()}
              className="inline-flex h-9 items-center justify-center rounded-full border border-border bg-surface px-4 text-[11px] font-medium uppercase tracking-[0.12em] text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              Open in Email Client
            </a>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-accent px-6 text-[11px] font-medium uppercase tracking-[0.12em] text-accent-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          Validate Message
        </button>
      </div>
    </form>
  );
}
