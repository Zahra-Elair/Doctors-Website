import type { Metadata } from "next";
import { Info, MapPin, Phone } from "lucide-react";
import { enabledServices, siteConfig } from "@/config/site";
import { resolvePage } from "@/lib/page-params";
import { formatAddress, telHref, whatsappHref } from "@/lib/contact";
import { localePath, routes } from "@/lib/i18n-helpers";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/sections/page-header";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { AppointmentForm } from "@/components/forms/appointment-form";
import { EmergencyNotice } from "@/components/layout/emergency-notice";
import { OpeningHoursList } from "@/components/sections/contact-details";
import { WhatsAppIcon } from "@/components/icons/brand-icons";

export async function generateMetadata({ params }: PageProps<"/[lang]/rendez-vous">): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  return pageMetadata(locale, dict, "appointment");
}

export default async function AppointmentPage({ params }: PageProps<"/[lang]/rendez-vous">) {
  const { locale, dict } = await resolvePage(params);
  const t = dict.appointment;
  const wa = whatsappHref(t.whatsappMessage);
  const address = formatAddress();
  const pending = <span className="italic text-muted/80">{dict.common.toConfirm}</span>;

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} intro={t.intro} />

      <Container className="pb-24 lg:pb-32">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="flex gap-4 rounded-2xl border border-sage/40 bg-sage-soft p-5" role="note">
              <Info className="mt-0.5 size-5 shrink-0 text-sage-deep" aria-hidden="true" />
              <div className="text-sm">
                <p className="font-semibold text-charcoal">{t.requestNoticeTitle}</p>
                <p className="mt-1 text-ink">{t.requestNotice}</p>
              </div>
            </div>
            <div className="mt-6 rounded-[2rem] border border-line bg-white/80 p-6 shadow-soft sm:p-10">
              <AppointmentForm
                locale={locale}
                labels={t.form}
                validation={dict.validation}
                services={enabledServices.map((s) => ({ id: s.id, title: dict.services.items[s.id].title }))}
                privacyHref={localePath(locale, routes.privacy)}
              />
            </div>
          </div>

          <aside className="space-y-5 lg:col-span-5 xl:col-span-4" aria-labelledby="alternatives-title">
            <h2 id="alternatives-title" className="text-2xl">
              {t.alternativesTitle}
            </h2>

            <div className="rounded-3xl border border-line bg-beige p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-ivory text-sage-deep">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-sans text-base font-semibold">{t.alternatives.call}</h3>
                  <p className="text-sm text-muted">{t.alternatives.callText}</p>
                </div>
              </div>
              {telHref ? (
                <ButtonLink href={telHref} variant="secondary" className="mt-5 w-full">
                  <span dir="ltr">{siteConfig.contact.phoneDisplay ?? siteConfig.contact.phone}</span>
                </ButtonLink>
              ) : (
                <p className="mt-4 text-sm">{pending}</p>
              )}
            </div>

            <div className="rounded-3xl border border-line bg-beige p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-ivory text-[#1f7a4d]">
                  <WhatsAppIcon className="size-5" />
                </span>
                <div>
                  <h3 className="font-sans text-base font-semibold">{t.alternatives.whatsapp}</h3>
                  <p className="text-sm text-muted">{t.alternatives.whatsappText}</p>
                </div>
              </div>
              {wa ? (
                <ButtonLink href={wa} variant="whatsapp" className="mt-5 w-full">
                  <WhatsAppIcon className="size-4" />
                  {dict.common.writeWhatsapp}
                </ButtonLink>
              ) : (
                <p className="mt-4 text-sm">{pending}</p>
              )}
            </div>

            <div className="rounded-3xl border border-line bg-beige p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-ivory text-rose">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-sans text-base font-semibold">{t.alternatives.visit}</h3>
                  <p className="text-sm text-ink">{address ? <address className="not-italic">{address}</address> : pending}</p>
                </div>
              </div>
              <OpeningHoursList t={dict.common} className="mt-6 border-t border-line pt-5 text-sm" />
            </div>

            <EmergencyNotice title={dict.common.emergency.title} text={dict.common.emergency.text} />
          </aside>
        </div>
      </Container>
    </>
  );
}
