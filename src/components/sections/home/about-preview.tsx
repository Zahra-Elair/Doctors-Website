import { ArrowRight, GraduationCap } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { siteConfig } from "@/config/site";
import { localePath, routes } from "@/lib/i18n-helpers";
import { Section, Eyebrow } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { DoctorPortrait } from "@/components/ui/doctor-portrait";

export function AboutPreview({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.about;
  const { doctor } = siteConfig;
  const quals = [...doctor.education, ...doctor.certifications].slice(0, 3);

  return (
    <Section tone="blush" labelledBy="about-preview-title">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none" data-reveal>
          <DoctorPortrait locale={locale} placeholderLabel={dict.common.placeholderPhoto} className="shadow-lift" />
          {doctor.yearsOfExperience && (
            <div className="absolute -bottom-6 end-6 rounded-2xl bg-charcoal px-6 py-4 text-ivory shadow-lift">
              <span className="block font-serif text-4xl">{doctor.yearsOfExperience}+</span>
              <span className="text-sm text-ivory/70">{t.yearsLabel}</span>
            </div>
          )}
        </div>
        <div className="lg:col-span-7" data-reveal>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 id="about-preview-title" className="text-4xl sm:text-5xl">
            {doctor.name[locale]}
          </h2>
          <p className="mt-3 text-lg text-rose">{doctor.title[locale]}</p>
          <p className="mt-8 text-lg text-muted">{dict.about.intro}</p>
          <p className="mt-4 text-muted">{doctor.biography[locale][0]}</p>
          {quals.length > 0 && (
            <ul className="mt-8 space-y-3">
              {quals.map((q, i) => (
                <li key={i} className="flex items-start gap-3 text-ink">
                  <GraduationCap className="mt-1 size-5 shrink-0 text-sage-deep" strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    {q.title[locale]} <span className="text-muted">— {q.place[locale]}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
          <ButtonLink href={localePath(locale, routes.about)} variant="secondary" className="mt-10">
            {t.cta}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
