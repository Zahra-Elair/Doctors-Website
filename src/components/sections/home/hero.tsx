import { ArrowRight, CalendarHeart, Check, Lock } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { siteConfig } from "@/config/site";
import { localePath, routes } from "@/lib/i18n-helpers";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/section";
import { DoctorPortrait } from "@/components/ui/doctor-portrait";
import { Blob, Botanical } from "@/components/ui/botanical";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.hero;
  const { doctor } = siteConfig;

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pb-20 pt-8 sm:pt-12 lg:pb-28 lg:pt-16">
      <Blob className="absolute -end-40 -top-40 size-[38rem] text-blush-soft" />
      <Container className="relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7 lg:pe-8">
          <div className="animate-fade-up">
            <Eyebrow>{t.eyebrow}</Eyebrow>
          </div>
          <h1
            id="hero-title"
            className="animate-fade-up text-[2.6rem] leading-[1.05] [animation-delay:80ms] sm:text-6xl lg:text-[4.4rem] rtl:leading-[1.35]"
          >
            {t.title}
          </h1>
          <p className="mt-6 animate-fade-up text-sm font-medium uppercase tracking-[0.18em] text-rose [animation-delay:140ms] rtl:tracking-normal rtl:text-base">
            {doctor.name[locale]} · {doctor.title[locale]}
          </p>
          <p className="mt-6 max-w-xl animate-fade-up text-lg text-muted [animation-delay:200ms] sm:text-xl">
            {t.description}
          </p>
          <div className="mt-10 flex animate-fade-up flex-col gap-3 [animation-delay:260ms] sm:flex-row">
            <ButtonLink href={localePath(locale, routes.appointment)}>
              <CalendarHeart className="size-[1.1rem]" aria-hidden="true" />
              {dict.common.bookAppointment}
            </ButtonLink>
            <ButtonLink href={`${localePath(locale)}#services`} variant="secondary">
              {dict.common.discoverServices}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" />
            </ButtonLink>
          </div>
          <ul className="mt-12 flex animate-fade-up flex-wrap gap-x-7 gap-y-3 text-sm text-ink [animation-delay:320ms]">
            {t.badges.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-sage-soft text-sage-deep">
                  <Check className="size-3" strokeWidth={2.5} aria-hidden="true" />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-fade-up [animation-delay:200ms] lg:col-span-5 lg:max-w-none">
          <div aria-hidden="true" className="absolute -inset-4 -z-0 rounded-[2.5rem] border border-rose/15 sm:-inset-5" />
          <DoctorPortrait locale={locale} placeholderLabel={dict.common.placeholderPhoto} priority className="relative shadow-lift" />
          <Botanical className="absolute -bottom-10 -start-14 hidden h-56 text-sage-deep/40 sm:block" />
          <div className="absolute -bottom-6 end-4 flex items-center gap-3 rounded-2xl border border-line bg-ivory/95 px-5 py-4 shadow-lift backdrop-blur sm:end-[-1.5rem]">
            <span className="grid size-10 place-items-center rounded-full bg-sage-soft text-sage-deep">
              <Lock className="size-4" aria-hidden="true" />
            </span>
            <span className="text-sm leading-snug">
              <span className="block font-medium text-charcoal">{dict.home.intro.pillars[2].title}</span>
              <span className="text-muted">{dict.home.intro.pillars[0].title} · {dict.home.intro.pillars[1].title}</span>
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
