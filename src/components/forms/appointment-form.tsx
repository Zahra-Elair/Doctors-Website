"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { LoaderCircle, Send, ShieldCheck } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { LIMITS, TIME_SLOTS, todayISO, validateAppointment, type AppointmentInput, type ErrorCode } from "@/lib/validation";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Field, Honeypot, describedBy, inputCls } from "./fields";
import { ErrorBanner, SuccessPanel } from "./form-status";
import { useFormSubmit } from "./use-form-submit";

export interface AppointmentFormLabels {
  title: string;
  fullName: string;
  fullNamePlaceholder: string;
  phone: string;
  phonePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  optional: string;
  date: string;
  time: string;
  timeOptions: Record<(typeof TIME_SLOTS)[number], string>;
  type: string;
  typePlaceholder: string;
  typeOther: string;
  message: string;
  messagePlaceholder: string;
  sensitiveWarning: string;
  consent: string;
  privacyLink: string;
  submit: string;
  submitting: string;
  required: string;
  fixErrors: string;
  success: { title: string; text: string; again: string };
  error: { title: string; text: string; rateLimited: string };
}

const EMPTY: AppointmentInput = {
  fullName: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  type: "",
  message: "",
  consent: false,
};

const FIELD_ORDER: (keyof AppointmentInput)[] = ["fullName", "phone", "email", "date", "time", "type", "message", "consent"];

const noopSubscribe = () => () => {};

export function AppointmentForm({
  locale,
  labels,
  validation,
  services,
  privacyHref,
}: {
  locale: Locale;
  labels: AppointmentFormLabels;
  validation: Record<ErrorCode, string>;
  services: { id: string; title: string }[];
  privacyHref: string;
}) {
  const [values, setValues] = useState<AppointmentInput>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof AppointmentInput, boolean>>>({});
  const [attempted, setAttempted] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const { status, error, serverErrors, submit, reset } = useFormSubmit("/api/appointment");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // Today's date in the visitor's timezone (client only, avoids hydration mismatch).
  const minDate = useSyncExternalStore(noopSubscribe, () => todayISO(), () => undefined);
  const allowedTypes = [...services.map((s) => s.id), "other"];

  // Pre-select the consultation type from "?motif=" (links from the services page).
  useEffect(() => {
    const motif = new URLSearchParams(window.location.search).get("motif");
    if (motif && services.some((s) => s.id === motif)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL
      setValues((v) => (v.type ? v : { ...v, type: motif }));
    }
  }, [services]);

  useEffect(() => {
    if (status !== "success" || !successRef.current) return;
    successRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    successRef.current.focus({ preventScroll: true });
  }, [status]);

  const errors = validateAppointment(values, allowedTypes, minDate);
  const visibleError = (name: keyof AppointmentInput) => {
    const code = (attempted || touched[name]) && errors[name];
    if (code) return validation[code];
    const server = serverErrors[name] as ErrorCode | undefined;
    return server ? validation[server] : undefined;
  };

  const set = <K extends keyof AppointmentInput>(name: K, value: AppointmentInput[K]) =>
    setValues((v) => ({ ...v, [name]: value }));
  const blur = (name: keyof AppointmentInput) => () => setTouched((t) => ({ ...t, [name]: true }));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAttempted(true);
    const firstInvalid = FIELD_ORDER.find((f) => errors[f]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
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
    return (
      <SuccessPanel
        ref={successRef}
        title={labels.success.title}
        text={labels.success.text}
        actionLabel={labels.success.again}
        onReset={reset}
      />
    );
  }

  const hasVisibleErrors = attempted && FIELD_ORDER.some((f) => errors[f]);
  const submitting = status === "submitting";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby="appointment-form-title" className="relative">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="appointment-form-title" className="text-3xl">
          {labels.title}
        </h2>
        <p className="text-xs text-muted">
          <span className="text-rose" aria-hidden="true">
            *
          </span>{" "}
          {labels.required}
        </p>
      </div>

      <div className="mt-6 space-y-4" aria-live="polite">
        {hasVisibleErrors && <ErrorBanner title={labels.fixErrors} />}
        {status === "error" && (
          <ErrorBanner title={labels.error.title} text={error === "rateLimited" ? labels.error.rateLimited : labels.error.text} />
        )}
      </div>

      <Honeypot value={honeypot} onChange={setHoneypot} />

      <fieldset disabled={submitting} className="mt-6 grid gap-6 sm:grid-cols-2">
        <Field id="fullName" label={labels.fullName} required error={visibleError("fullName")} className="sm:col-span-2">
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            maxLength={LIMITS.name}
            placeholder={labels.fullNamePlaceholder}
            value={values.fullName}
            onChange={(e) => set("fullName", e.target.value)}
            onBlur={blur("fullName")}
            aria-required="true"
            aria-invalid={Boolean(visibleError("fullName"))}
            aria-describedby={describedBy("fullName", visibleError("fullName"))}
            className={inputCls}
          />
        </Field>

        <Field id="phone" label={labels.phone} required error={visibleError("phone")}>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            placeholder={labels.phonePlaceholder}
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            onBlur={blur("phone")}
            aria-required="true"
            aria-invalid={Boolean(visibleError("phone"))}
            aria-describedby={describedBy("phone", visibleError("phone"))}
            className={cn(inputCls, "rtl:text-end")}
          />
        </Field>

        <Field id="email" label={labels.email} optionalLabel={labels.optional} error={visibleError("email")}>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            dir="ltr"
            placeholder={labels.emailPlaceholder}
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            onBlur={blur("email")}
            aria-invalid={Boolean(visibleError("email"))}
            aria-describedby={describedBy("email", visibleError("email"))}
            className={cn(inputCls, "rtl:text-end")}
          />
        </Field>

        <Field id="date" label={labels.date} required error={visibleError("date")}>
          <input
            id="date"
            name="date"
            type="date"
            min={minDate}
            value={values.date}
            onChange={(e) => set("date", e.target.value)}
            onBlur={blur("date")}
            aria-required="true"
            aria-invalid={Boolean(visibleError("date"))}
            aria-describedby={describedBy("date", visibleError("date"))}
            className={inputCls}
          />
        </Field>

        <Field id="time" label={labels.time} required error={visibleError("time")}>
          <select
            id="time"
            name="time"
            value={values.time}
            onChange={(e) => set("time", e.target.value)}
            onBlur={blur("time")}
            aria-required="true"
            aria-invalid={Boolean(visibleError("time"))}
            aria-describedby={describedBy("time", visibleError("time"))}
            className={cn(inputCls, !values.time && "text-muted/70")}
          >
            <option value="" disabled>
              —
            </option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {labels.timeOptions[slot]}
              </option>
            ))}
          </select>
        </Field>

        <Field id="type" label={labels.type} required error={visibleError("type")} className="sm:col-span-2">
          <select
            id="type"
            name="type"
            value={values.type}
            onChange={(e) => set("type", e.target.value)}
            onBlur={blur("type")}
            aria-required="true"
            aria-invalid={Boolean(visibleError("type"))}
            aria-describedby={describedBy("type", visibleError("type"))}
            className={cn(inputCls, !values.type && "text-muted/70")}
          >
            <option value="" disabled>
              {labels.typePlaceholder}
            </option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
            <option value="other">{labels.typeOther}</option>
          </select>
        </Field>

        <Field
          id="message"
          label={labels.message}
          optionalLabel={labels.optional}
          hint={labels.sensitiveWarning}
          error={visibleError("message")}
          className="sm:col-span-2"
        >
          <textarea
            id="message"
            name="message"
            rows={3}
            maxLength={LIMITS.message}
            placeholder={labels.messagePlaceholder}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            onBlur={blur("message")}
            aria-invalid={Boolean(visibleError("message"))}
            aria-describedby={describedBy("message", visibleError("message"), labels.sensitiveWarning)}
            className={cn(inputCls, "resize-y")}
          />
          <span className="mt-1 self-end text-xs text-muted" aria-hidden="true">
            {values.message.length}/{LIMITS.message}
          </span>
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
              aria-describedby={visibleError("consent") ? "consent-error" : undefined}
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
            <p id="consent-error" role="alert" className="mt-2 text-sm text-rose">
              {visibleError("consent")}
            </p>
          )}
        </div>
      </fieldset>

      <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-xs text-muted">
          <ShieldCheck className="size-4 text-sage-deep" aria-hidden="true" />
          {labels.privacyLink} · HTTPS
        </p>
        <button type="submit" disabled={submitting} className={buttonClasses("primary", "w-full sm:w-auto")}>
          {submitting ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="size-4 rtl:-scale-x-100" aria-hidden="true" />
          )}
          {submitting ? labels.submitting : labels.submit}
        </button>
      </div>
    </form>
  );
}
