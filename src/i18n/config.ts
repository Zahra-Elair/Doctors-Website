export const locales = ["fr", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";
export const localeCookie = "NEXT_LOCALE";

export const localeMeta: Record<Locale, { label: string; dir: "ltr" | "rtl"; ogLocale: string; hreflang: string }> = {
  fr: { label: "Français", dir: "ltr", ogLocale: "fr_TN", hreflang: "fr-TN" },
  ar: { label: "العربية", dir: "rtl", ogLocale: "ar_TN", hreflang: "ar-TN" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
