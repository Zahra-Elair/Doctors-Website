import type { Metadata } from "next";
import { siteConfig, enabledServices } from "@/config/site";
import { localeMeta, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatAddress } from "./contact";
import { fill, localePath, routes } from "./i18n-helpers";

type PageKey = "home" | "about" | "services" | "appointment" | "contact" | "legal" | "privacy";

const pagePaths: Record<PageKey, string> = {
  home: routes.home,
  about: routes.about,
  services: routes.services,
  appointment: routes.appointment,
  contact: routes.contact,
  legal: routes.legal,
  privacy: routes.privacy,
};

export function absoluteUrl(path: string) {
  return new URL(path, siteConfig.url).toString();
}

/** "à Tunis" / "في تونس" when the city is set, otherwise "en Tunisie" / "في تونس". */
export function cityVars(dict: Dictionary, locale: Locale) {
  const { city: rawCity, cityName } = siteConfig.contact.address;
  const city = cityName?.[locale] ?? rawCity;
  return {
    atCity: city ? fill(dict.meta.atCity, { city }) : dict.meta.atCountry,
    cityName: city ?? dict.meta.defaultCity,
  };
}

export function pageMetadata(locale: Locale, dict: Dictionary, page: PageKey): Metadata {
  const doctor = siteConfig.doctor.name[locale];
  const m = dict.meta[page];
  const vars = cityVars(dict, locale);
  const title = fill(m.title, vars);
  const description = fill(m.description, vars);
  const path = pagePaths[page];
  const url = localePath(locale, path);

  const languages = Object.fromEntries(locales.map((l) => [localeMeta[l].hreflang, localePath(l, path)]));

  return {
    title: page === "home" ? { absolute: `${doctor} — ${title}` } : title,
    description,
    alternates: {
      canonical: url,
      languages: { ...languages, "x-default": localePath("fr", path) },
    },
    openGraph: {
      type: "website",
      url,
      title: page === "home" ? `${doctor} — ${title}` : `${title} | ${doctor}`,
      description,
      siteName: doctor,
      locale: localeMeta[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeMeta[l].ogLocale),
    },
    twitter: { card: "summary_large_image", title, description },
    robots: page === "legal" || page === "privacy" ? { index: true, follow: true } : undefined,
  };
}

/** schema.org structured data for the practice (Physician + MedicalClinic). */
export function practiceJsonLd(locale: Locale, dict: Dictionary) {
  const { doctor, contact, openingHours } = siteConfig;
  const address = formatAddress();
  const dayMap = { monFri: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], sat: ["Saturday"], sun: ["Sunday"] };

  const hoursSpec = openingHours
    .filter((h) => h.hours && h.hours !== "closed" && /\d{1,2}:\d{2}.*\d{1,2}:\d{2}/.test(h.hours))
    .map((h) => {
      const [opens, closes] = h.hours!.match(/\d{1,2}:\d{2}/g)!;
      return { "@type": "OpeningHoursSpecification", dayOfWeek: dayMap[h.days], opens, closes };
    });

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["Physician", "MedicalClinic"],
    "@id": absoluteUrl(`/${locale}#practice`),
    name: doctor.name[locale],
    description: fill(dict.meta.home.description, cityVars(dict, locale)),
    url: absoluteUrl(`/${locale}`),
    medicalSpecialty: ["Gynecologic", "Obstetric"],
    availableLanguage: ["fr", "ar"],
    availableService: enabledServices.map((s) => ({
      "@type": "MedicalProcedure",
      name: dict.services.items[s.id].title,
    })),
    isAcceptingNewPatients: true,
  };
  if (doctor.portrait) data.image = absoluteUrl(doctor.portrait);
  if (contact.phone) data.telephone = contact.phone;
  if (contact.email) data.email = contact.email;
  if (address) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: contact.address.street ?? undefined,
      addressLocality: contact.address.city ?? undefined,
      postalCode: contact.address.postalCode ?? undefined,
      addressRegion: contact.address.region ?? undefined,
      addressCountry: contact.address.country,
    };
  }
  if (contact.geo) data.geo = { "@type": "GeoCoordinates", latitude: contact.geo.lat, longitude: contact.geo.lng };
  if (hoursSpec.length) data.openingHoursSpecification = hoursSpec;
  const sameAs = Object.values(siteConfig.social).filter(Boolean);
  if (sameAs.length) data.sameAs = sameAs;
  return data;
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // Static, server-generated data only (no user input).
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
