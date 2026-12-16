/**
 * Shared validation for the appointment and contact forms (client + server).
 * Returns error *codes*; messages are translated in the dictionaries.
 */
export type ErrorCode =
  | "required"
  | "nameShort"
  | "phoneInvalid"
  | "emailInvalid"
  | "datePast"
  | "dateInvalid"
  | "consentRequired"
  | "tooLong"
  | "choiceInvalid";

export const LIMITS = { name: 80, message: 600, subject: 120 } as const;
export const TIME_SLOTS = ["morning", "midday", "afternoon", "any"] as const;
export type TimeSlot = (typeof TIME_SLOTS)[number];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizePhone(value: string) {
  return value.replace(/[\s.\-()]/g, "");
}

/** Tunisian numbers (8 digits, optional +216/00216) or international (8–15 digits). */
export function isValidPhone(value: string) {
  const v = normalizePhone(value);
  return /^(\+|00)?\d{8,15}$/.test(v);
}

export function isValidEmail(value: string) {
  return EMAIL_RE.test(value.trim());
}

/** Today's date as YYYY-MM-DD in the visitor's (or server's) local time. */
export function todayISO(now = new Date()) {
  const tz = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - tz).toISOString().slice(0, 10);
}

export interface AppointmentInput {
  fullName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  type: string;
  message: string;
  consent: boolean;
}

export interface ContactInput {
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  consent: boolean;
}

type Errors<T> = Partial<Record<keyof T, ErrorCode>>;

function checkName(v: string): ErrorCode | undefined {
  const t = v.trim();
  if (!t) return "required";
  if (t.length < 2) return "nameShort";
  if (t.length > LIMITS.name) return "tooLong";
}

export function validateAppointment(input: AppointmentInput, allowedTypes: string[], today = todayISO()) {
  const e: Errors<AppointmentInput> = {};
  const name = checkName(input.fullName);
  if (name) e.fullName = name;

  if (!input.phone.trim()) e.phone = "required";
  else if (!isValidPhone(input.phone)) e.phone = "phoneInvalid";

  if (input.email.trim() && !isValidEmail(input.email)) e.email = "emailInvalid";

  if (!input.date) e.date = "required";
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date) || Number.isNaN(Date.parse(input.date))) e.date = "dateInvalid";
  else if (input.date < today) e.date = "datePast";

  if (!input.time) e.time = "required";
  else if (!(TIME_SLOTS as readonly string[]).includes(input.time)) e.time = "choiceInvalid";

  if (!input.type) e.type = "required";
  else if (!allowedTypes.includes(input.type)) e.type = "choiceInvalid";

  if (input.message.length > LIMITS.message) e.message = "tooLong";
  if (!input.consent) e.consent = "consentRequired";
  return e;
}

export function validateContact(input: ContactInput) {
  const e: Errors<ContactInput> = {};
  const name = checkName(input.fullName);
  if (name) e.fullName = name;

  const hasPhone = Boolean(input.phone.trim());
  const hasEmail = Boolean(input.email.trim());
  if (!hasPhone && !hasEmail) {
    e.phone = "required";
    e.email = "required";
  }
  if (hasPhone && !isValidPhone(input.phone)) e.phone = "phoneInvalid";
  if (hasEmail && !isValidEmail(input.email)) e.email = "emailInvalid";

  if (input.subject.length > LIMITS.subject) e.subject = "tooLong";
  if (!input.message.trim()) e.message = "required";
  else if (input.message.length > LIMITS.message) e.message = "tooLong";
  if (!input.consent) e.consent = "consentRequired";
  return e;
}
