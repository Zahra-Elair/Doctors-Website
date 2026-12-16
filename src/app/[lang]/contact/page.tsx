import type { Metadata } from "next";
import { resolvePage } from "@/lib/page-params";
import { localePath, routes } from "@/lib/i18n-helpers";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/sections/page-header";
import { Container } from "@/components/ui/container";
import { ContactDetails, OpeningHoursList } from "@/components/sections/contact-details";
import { MapEmbed } from "@/components/sections/map-embed";
import { ContactForm } from "@/components/forms/contact-form";
import { EmergencyNotice } from "@/components/layout/emergency-notice";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  return pageMetadata(locale, dict, "contact");
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { locale, dict } = await resolvePage(params);
  const t = dict.contact;
  const af = dict.appointment.form;

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <Container className="pb-24 lg:pb-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-8 lg:col-span-5">
            <div className="rounded-[2rem] border border-line bg-beige p-7 sm:p-9">
              <h2 className="text-2xl">{t.detailsTitle}</h2>
              <ContactDetails t={dict.common} whatsappMessage={dict.appointment.whatsappMessage} className="mt-7" />
              <OpeningHoursList t={dict.common} className="mt-9 border-t border-line pt-7" />
            </div>
            <EmergencyNotice title={dict.common.emergency.title} text={dict.common.emergency.text} />
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] border border-line bg-white/80 p-6 shadow-soft sm:p-10">
              <ContactForm
                locale={locale}
                labels={{
                  ...t.form,
                  submitting: af.submitting,
                  optional: af.optional,
                  sensitiveWarning: af.sensitiveWarning,
                  consent: af.consent,
                  privacyLink: af.privacyLink,
                  required: af.required,
                  fixErrors: af.fixErrors,
                  error: af.error,
                }}
                validation={dict.validation}
                privacyHref={localePath(locale, routes.privacy)}
              />
            </div>
          </div>
        </div>

        <section aria-labelledby="map-title" className="mt-16">
          <h2 id="map-title" className="text-3xl">
            {t.mapTitle}
          </h2>
          <MapEmbed
            locale={locale}
            title={t.mapIframeTitle}
            pendingText={t.mapPending}
            directionsLabel={dict.common.directions}
            className="mt-6 h-[28rem]"
          />
        </section>
      </Container>
    </>
  );
}
