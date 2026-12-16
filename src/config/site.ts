/**
 * ============================================================================
 *  SITE CONFIGURATION — the single place to edit the practice's information.
 * ============================================================================
 *
 *  ⚠️  Everything marked `null` or written between [brackets] is a PLACEHOLDER.
 *      Replace it only with information confirmed by the doctor.
 *      - `null` values are shown on the site as "À confirmer" / "سيتم التأكيد".
 *      - [Bracketed] texts are displayed as-is so they are easy to spot.
 *
 *  Medical content (services, descriptions) must be reviewed and approved by
 *  the doctor before publication. Never add testimonials without the
 *  patient's written authorization.
 */
import type { Locale } from "@/i18n/config";
import type { ServiceIconName } from "@/components/icons/service-icons";

export type Localized = Record<Locale, string>;

export type ServiceId =
  | "gynecology"
  | "pregnancy"
  | "obstetrics"
  | "ultrasound"
  | "contraception"
  | "menstrual"
  | "pcos"
  | "menopause"
  | "fertility"
  | "screening"
  | "breast"
  | "postpartum";

export interface TimelineEntry {
  period: string;
  title: Localized;
  place: Localized;
}

export interface Testimonial {
  /** Initials or first name only — with the patient's written consent. */
  author: string;
  text: Localized;
  /** Date the authorization was obtained (internal record). */
  authorizedOn: string;
}

export interface OpeningHours {
  /** Key of `common.days` in the dictionaries. */
  days: "monFri" | "sat" | "sun";
  /** e.g. "08:30 – 17:00", "closed", or null (= to be confirmed). */
  hours: string | null;
}

export const siteConfig = {
  /** Public URL of the site (used for SEO, sitemap, Open Graph). */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),

  doctor: {
    name: { fr: "Dr Aziza Debbiche", ar: "الدكتورة عزيزة دبيش" } as Localized,
    /** Short form used in the logo. */
    shortName: { fr: "Aziza Debbiche", ar: "عزيزة دبيش" } as Localized,
    title: {
      fr: "Gynécologue obstétricienne",
      ar: "طبيبة أخصائية في أمراض النساء والتوليد",
    } as Localized,
    /** Path to a portrait in /public (e.g. "/images/dr-portrait.jpg"). null = elegant placeholder. */
    portrait: null as string | null,
    /** Years of experience, shown only when set. */
    yearsOfExperience: null as number | null,
    biography: {
      fr: [
        "[Biographie professionnelle à rédiger avec le Dr Debbiche : parcours, formation, centres d'intérêt médicaux.]",
        "[Deuxième paragraphe : expérience hospitalière ou en cabinet, domaines de prédilection, langues parlées.]",
      ],
      ar: [
        "[سيرة مهنية تُكتب بالتنسيق مع الدكتورة: المسار، التكوين، مجالات الاهتمام الطبي.]",
        "[فقرة ثانية: الخبرة الاستشفائية أو في العيادة، مجالات التخصص، اللغات المتحدَّث بها.]",
      ],
    } as Record<Locale, string[]>,
    education: [
      {
        period: "[Année]",
        title: { fr: "[Diplôme de Docteur en médecine]", ar: "[شهادة دكتور في الطب]" },
        place: { fr: "[Faculté de médecine — à confirmer]", ar: "[كلية الطب — للتأكيد]" },
      },
      {
        period: "[Année]",
        title: {
          fr: "[Diplôme de spécialité en gynécologie-obstétrique]",
          ar: "[شهادة الاختصاص في أمراض النساء والتوليد]",
        },
        place: { fr: "[Établissement — à confirmer]", ar: "[المؤسسة — للتأكيد]" },
      },
    ] as TimelineEntry[],
    certifications: [
      {
        period: "[Année]",
        title: { fr: "[Certification / diplôme complémentaire]", ar: "[شهادة / دبلوم تكميلي]" },
        place: { fr: "[Organisme — à confirmer]", ar: "[الجهة — للتأكيد]" },
      },
    ] as TimelineEntry[],
    experience: [
      {
        period: "[Période]",
        title: { fr: "[Poste occupé]", ar: "[المنصب]" },
        place: { fr: "[Service / établissement — à confirmer]", ar: "[القسم / المؤسسة — للتأكيد]" },
      },
    ] as TimelineEntry[],
  },

  contact: {
    /** International format, digits only after "+", e.g. "+21671000000". */
    phone: "+21600000000" as string | null, // PLACEHOLDER
    /** How the number is displayed, e.g. "+216 71 000 000". */
    phoneDisplay: "+216 XX XXX XXX" as string | null, // PLACEHOLDER
    /** WhatsApp number, international format without "+" or spaces, e.g. "21698000000". */
    whatsapp: "21600000000" as string | null, // PLACEHOLDER
    email: null as string | null,
    address: {
      street: "[Adresse du cabinet]" as string | null, // PLACEHOLDER
      city: "Tunis" as string | null,
      /** City as written in each language, used in page titles and descriptions. */
      cityName: { fr: "Tunis", ar: "تونس" } as Record<Locale, string> | null,
      postalCode: "[Code postal]" as string | null, // PLACEHOLDER
      region: null as string | null,
      country: "TN",
    },
    /** Text searched on Google Maps for the embedded map (e.g. "Cabinet Dr X, Rue Y, Tunis"). */
    mapQuery: null as string | null,
    /** Optional coordinates for structured data. */
    geo: null as { lat: number; lng: number } | null,
  },

  openingHours: [
    { days: "monFri", hours: null },
    { days: "sat", hours: null },
    { days: "sun", hours: null },
  ] as OpeningHours[],

  social: {
    instagram: null as string | null,
    facebook: null as string | null,
    linkedin: null as string | null,
  },

  /**
   * Services offered. Set `enabled: false` for any service not confirmed by
   * the doctor — it disappears everywhere (cards, forms, structured data).
   * Texts live in src/i18n/dictionaries/{fr,ar}.ts under `services.items`.
   */
  services: [
    { id: "gynecology", icon: "stethoscope", enabled: true, featured: true },
    { id: "pregnancy", icon: "baby", enabled: true, featured: true },
    { id: "obstetrics", icon: "heartPulse", enabled: true, featured: false },
    { id: "ultrasound", icon: "scan", enabled: true, featured: true },
    { id: "contraception", icon: "shield", enabled: true, featured: true },
    { id: "menstrual", icon: "calendar", enabled: true, featured: false },
    { id: "pcos", icon: "flower", enabled: true, featured: false },
    { id: "menopause", icon: "leaf", enabled: true, featured: true },
    { id: "fertility", icon: "sprout", enabled: true, featured: true },
    { id: "screening", icon: "microscope", enabled: true, featured: false },
    { id: "breast", icon: "ribbon", enabled: true, featured: false },
    { id: "postpartum", icon: "handHeart", enabled: true, featured: false },
  ] as { id: ServiceId; icon: ServiceIconName; enabled: boolean; featured: boolean }[],

  /** Only authentic, authorized testimonials. Empty = section hidden. */
  testimonials: [] as Testimonial[],

  /** Legal entity details for the legal notice page. */
  legal: {
    publisher: null as string | null,
    registrationNumber: null as string | null,
    host: null as string | null,
  },
};

export type SiteConfig = typeof siteConfig;

export const enabledServices = siteConfig.services.filter((s) => s.enabled);
