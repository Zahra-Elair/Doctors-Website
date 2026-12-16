"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LoaderCircle, Send } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { LIMITS, validateContact, type ContactInput, type ErrorCode } from "@/lib/validation";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Field, Honeypot, describedBy, inputCls } from "./fields";
import { ErrorBanner, SuccessPanel } from "./form-status";
import { useFormSubmit } from "./use-form-submit";

export interface ContactFormLabels {
  title: string;
  intro: string;
  fullName: string;
  phone: string;
  email: string;
  contactHint: string;
  subject: string;
  subjectPlaceholder: string;
  message: string;
  messagePlaceholder: string;
  submit: string;
  submitting: string;
  optional: string;
  sensitiveWarning: string;
  consent: string;
  privacyLink: string;
  required: string;
  fixErrors: string;
  success: { title: string; text: string; again: string };
  error: { title: string; text: string; rateLimited: string };
}

const EMPTY: ContactInput = { fullName: "", phone: "", email: "", subject: "", message: "", consent: false };
const ORDER: (keyof ContactInput)[] = ["fullName", "phone", "email", "subject", "message", "consent"];

export function ContactForm({
  locale,
  labels,
  validation,
  privacyHref,
}: {
  locale: Locale;
  labels: ContactFormLabels;
  validation: Record<ErrorCode, string> & { contactRequired: string };
  privacyHref: string;
}) {
  const [values, setValues] = useState<ContactInput>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [attempted, setAttempted] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const { status, error, serverErrors, submit, reset } = useFormSubmit("/api/contact");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status !== "success" || !successRef.current) return;
    successRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    successRef.current.focus({ preventScroll: true });
  }, [status]);

  const errors = validateContact(values);
  const bothMissing = !values.phone.trim() && !values.email.trim();
  const visibleError = (name: keyof ContactInput) => {
    const code = (attempted || touched[name]) && errors[name];
    if (code) return code === "required" && (name === "phone" || name === "email") && bothMissing ? validation.contactRequired : validation[code];
    const server = serverErrors[name] as ErrorCode | undefined;
    return server ? validation[server] : undefined;
  };
  const set = <K extends keyof ContactInput>(name: K, value: ContactInput[K]) => setValues((v) => ({ ...v, [name]: value }));
  const blur = (name: keyof ContactInput) => () => setTouched((t) => ({ ...t, [name]: true }));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAttempted(true);
    const first = ORDER.find((f) => errors[f]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const ok = await submit({ ...values, locale, website: honeypot });
    if (ok) {
      setValues(EMPTY);
      setTouched({});
      setAttempted(false);
    }
  }

  if (status === "success") {
    return <SuccessPanel ref={successRef} title={labels.success.title} text={labels.success.text} actionLabel={labels.success.again} onReset={reset} />;
  }

  const submitting = status === "submitting";
  const hasVisibleErrors = attempted && ORDER.some((f) => errors[f]);

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby="contact-form-title" className="relative">
      <h2 id="contact-form-title" className="text-3xl">
        {labels.title}
      </h2>
      <p className="mt-2 text-sm text-muted">{labels.intro}</p>

      <div className="mt-6 space-y-4" aria-live="polite">
        {hasVisibleErrors && <ErrorBanner title={labels.fixErrors} />}
        {status === "error" && (
          <ErrorBanner title={labels.error.title} text={error === "rateLimited" ? labels.error.rateLimited : labels.error.text} />
        )}
      </div>

      <Honeypot value={honeypot} onChange={setHoneypot} />

      <fieldset disabled={submitting} className="mt-6 grid gap-6 sm:grid-cols-2">
        <Field id="c-fullName" label={labels.fullName} required error={visibleError("fullName")} className="sm:col-span-2">
          <input
            id="c-fullName"
            name="fullName"
            autoComplete="name"
            maxLength={LIMITS.name}
            value={values.fullName}
            onChange={(e) => set("fullName", e.target.value)}
            onBlur={blur("fullName")}
            aria-required="true"
            aria-invalid={Boolean(visibleError("fullName"))}
            aria-describedby={describedBy("c-fullName", visibleError("fullName"))}
            className={inputCls}
          />
        </Field>
        <Field id="c-phone" label={labels.phone} hint={labels.contactHint} error={visibleError("phone")}>
          <input
            id="c-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            onBlur={blur("phone")}
            aria-invalid={Boolean(visibleError("phone"))}
            aria-describedby={describedBy("c-phone", visibleError("phone"), labels.contactHint)}
            className={cn(inputCls, "rtl:text-end")}
          />
        </Field>
        <Field id="c-email" label={labels.email} error={visibleError("email")}>
          <input
            id="c-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            dir="ltr"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            onBlur={blur("email")}
            aria-invalid={Boolean(visibleError("email"))}
            aria-describedby={describedBy("c-email", visibleError("email"))}
            className={cn(inputCls, "rtl:text-end")}
          />
        </Field>
        <Field id="c-subject" label={labels.subject} optionalLabel={labels.optional} error={visibleError("subject")} className="sm:col-span-2">
          <input
            id="c-subject"
            name="subject"
            maxLength={LIMITS.subject}
            placeholder={labels.subjectPlaceholder}
            value={values.subject}
            onChange={(e) => set("subject", e.target.value)}
            onBlur={blur("subject")}
            aria-invalid={Boolean(visibleError("subject"))}
            className={inputCls}
          />
        </Field>
        <Field
          id="c-message"
          label={labels.message}
          required
          hint={labels.sensitiveWarning}
          error={visibleError("message")}
          className="sm:col-span-2"
        >
          <textarea
            id="c-message"
            name="message"
            rows={5}
            maxLength={LIMITS.message}
            placeholder={labels.messagePlaceholder}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            onBlur={blur("message")}
            aria-required="true"
            aria-invalid={Boolean(visibleError("message"))}
            aria-describedby={describedBy("c-message", visibleError("message"), labels.sensitiveWarning)}
            className={cn(inputCls, "resize-y")}
          />
        </Field>
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line bg-beige/60 p-4 text-sm text-ink">
            <input
              type="checkbox"
              name="consent"
              checked={values.consent}
              onChange={(e) => {
                set("consent", e.target.checked);
                setTouched((t) => ({ ...t, consent: true }));
              }}
              aria-required="true"
              aria-invalid={Boolean(visibleError("consent"))}
              aria-describedby={visibleError("consent") ? "c-consent-error" : undefined}
              className="mt-0.5 size-5 shrink-0 cursor-pointer accent-sage-deep"
            />
            <span>
              {labels.consent}{" "}
              <Link href={privacyHref} className="font-medium text-charcoal underline underline-offset-4 hover:text-rose">
                {labels.privacyLink}
              </Link>
              <span className="text-rose" aria-hidden="true">
                {" "}*
              </span>
            </span>
          </label>
          {visibleError("consent") && (
            <p id="c-consent-error" role="alert" className="mt-2 text-sm text-rose">
              {visibleError("consent")}
            </p>
          )}
        </div>
      </fieldset>

      <button type="submit" disabled={submitting} className={buttonClasses("primary", "mt-8 w-full sm:w-auto")} data-locale={locale}>
        {submitting ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4 rtl:-scale-x-100" aria-hidden="true" />}
        {submitting ? labels.submitting : labels.submit}
      </button>
    </form>
  );
}
