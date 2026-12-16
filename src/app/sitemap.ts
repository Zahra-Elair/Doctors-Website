import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { localeMeta, locales } from "@/i18n/config";
import { routes } from "@/lib/i18n-helpers";

const priorities: Record<string, number> = {
  [routes.home]: 1,
  [routes.appointment]: 0.9,
  [routes.services]: 0.9,
  [routes.about]: 0.8,
  [routes.contact]: 0.8,
  [routes.legal]: 0.2,
  [routes.privacy]: 0.2,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  return Object.values(routes).flatMap((path) =>
    locales.map((locale) => ({
      url: `${base}/${locale}${path === "/" ? "" : path}`,
      changeFrequency: "monthly" as const,
      priority: priorities[path] ?? 0.5,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [localeMeta[l].hreflang, `${base}/${l}${path === "/" ? "" : path}`]),
        ),
      },
    })),
  );
}
