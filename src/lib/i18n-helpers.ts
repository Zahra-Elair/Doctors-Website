import type { Locale } from "@/i18n/config";

/** Replace {placeholders} in a translated string. */
export function fill(template: string, vars: Record<string, string | number | null | undefined>) {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? `{${key}}`));
}

/** Build a localized internal path, e.g. localePath("ar", "/contact") → "/ar/contact". */
export function localePath(locale: Locale, path = "") {
  const clean = path === "/" ? "" : path;
  return `/${locale}${clean}`;
}


export const routes = {
  home: "/",
  about: "/a-propos",
  services: "/soins",
  appointment: "/rendez-vous",
  contact: "/contact",
  legal: "/mentions-legales",
  privacy: "/confidentialite",
} as const;
