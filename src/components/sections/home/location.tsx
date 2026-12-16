import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { Section, SectionHeading } from "@/components/ui/section";
import { ContactDetails, OpeningHoursList } from "@/components/sections/contact-details";
import { MapEmbed } from "@/components/sections/map-embed";

export function Location({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.location;
  return (
    <Section tone="beige" labelledBy="location-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading id="location-title" eyebrow={t.eyebrow} title={t.title} description={t.description} />
          <div className="mt-10" data-reveal>
            <ContactDetails t={dict.common} whatsappMessage={dict.appointment.whatsappMessage} />
          </div>
          <div className="mt-10 rounded-3xl border border-line bg-ivory p-7" data-reveal>
            <OpeningHoursList t={dict.common} />
          </div>
        </div>
        <div className="lg:col-span-7" data-reveal>
          <MapEmbed
            locale={locale}
            title={dict.contact.mapIframeTitle}
            pendingText={dict.contact.mapPending}
            directionsLabel={dict.common.directions}
            className="h-full min-h-[26rem]"
          />
        </div>
      </div>
    </Section>
  );
}
