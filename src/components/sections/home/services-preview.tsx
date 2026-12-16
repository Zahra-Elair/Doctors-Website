import { ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { enabledServices } from "@/config/site";
import { localePath, routes } from "@/lib/i18n-helpers";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { ServiceCard } from "@/components/sections/service-card";

export function ServicesPreview({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.services;
  const featured = enabledServices.filter((s) => s.featured).slice(0, 6);
  const list = featured.length ? featured : enabledServices.slice(0, 6);
  if (!list.length) return null;

  return (
    <Section id="services" labelledBy="services-title">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeading id="services-title" eyebrow={t.eyebrow} title={t.title} description={t.description} />
        <div data-reveal className="shrink-0">
          <ButtonLink href={localePath(locale, routes.services)} variant="secondary">
            {t.cta}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((s, i) => (
          <ServiceCard
            key={s.id}
            icon={s.icon}
            title={dict.services.items[s.id].title}
            text={dict.services.items[s.id].short}
            href={`${localePath(locale, routes.services)}#${s.id}`}
            linkLabel={dict.common.learnMore}
            delay={(i % 3) * 90}
          />
        ))}
      </div>
    </Section>
  );
}
