import { CalendarHeart, Info, Phone } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { telHref, whatsappHref } from "@/lib/contact";
import { localePath, routes } from "@/lib/i18n-helpers";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/section";
import { Botanical } from "@/components/ui/botanical";
import { WhatsAppIcon } from "@/components/icons/brand-icons";

export function AppointmentCta({
  locale,
  dict,
  title,
  description,
}: {
  locale: Locale;
  dict: Dictionary;
  title?: string;
  description?: string;
}) {
  const t = dict.home.appointment;
  const wa = whatsappHref(dict.appointment.whatsappMessage);
  return (
    <section aria-labelledby="cta-title" className="px-3 py-3 sm:px-5">
      <div className="relative overflow-hidden rounded-[2rem] bg-charcoal text-ivory sm:rounded-[2.5rem]">
        <Botanical className="absolute -bottom-16 end-4 h-96 text-ivory/10 sm:end-16" />
        <Botanical className="absolute -top-24 start-[-3rem] h-80 rotate-180 text-blush/10" />
        <Container className="relative py-20 sm:py-24 lg:py-28">
          <div className="max-w-2xl" data-reveal>
            <Eyebrow className="text-blush [&>span]:bg-blush/60">{t.eyebrow}</Eyebrow>
            <h2 id="cta-title" className="text-4xl text-ivory sm:text-5xl">
              {title ?? t.title}
            </h2>
            <p className="mt-5 text-lg text-ivory/70">{description ?? t.description}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href={localePath(locale, routes.appointment)} variant="light">
                <CalendarHeart className="size-[1.1rem]" aria-hidden="true" />
                {dict.common.bookAppointment}
              </ButtonLink>
              {telHref && (
                <ButtonLink href={telHref} variant="outlineLight">
                  <Phone className="size-4" aria-hidden="true" />
                  {dict.common.callUs}
                </ButtonLink>
              )}
              {wa && (
                <ButtonLink href={wa} variant="outlineLight">
                  <WhatsAppIcon className="size-4" />
                  {dict.common.writeWhatsapp}
                </ButtonLink>
              )}
            </div>
            <p className="mt-8 flex items-center gap-2 text-sm text-ivory/60">
              <Info className="size-4 shrink-0" aria-hidden="true" />
              {t.note}
            </p>
          </div>
        </Container>
      </div>
    </section>
  );
}
