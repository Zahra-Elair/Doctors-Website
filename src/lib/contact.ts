import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";

const { contact } = siteConfig;

export const telHref = contact.phone ? `tel:${contact.phone.replace(/\s+/g, "")}` : null;
export const mailHref = contact.email ? `mailto:${contact.email}` : null;

/** WhatsApp link with a generic, non-medical prefilled message (no patient data in the URL). */
export function whatsappHref(message?: string) {
  if (!contact.whatsapp) return null;
  const base = `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function formatAddress(): string | null {
  const { street, postalCode, city } = contact.address;
  if (!street && !city) return null;
  return [street, [postalCode, city].filter(Boolean).join(" ")].filter(Boolean).join(", ");
}

export function mapEmbedSrc(locale: Locale) {
  if (!contact.mapQuery) return null;
  return `https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&hl=${locale}&output=embed`;
}

export function directionsHref() {
  if (!contact.mapQuery) return null;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contact.mapQuery)}`;
}
