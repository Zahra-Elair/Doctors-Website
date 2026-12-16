import type { Metadata } from "next";
import { Award, Briefcase, GraduationCap } from "lucide-react";
import { siteConfig, type TimelineEntry } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { resolvePage } from "@/lib/page-params";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/sections/page-header";
import { Section, SectionHeading } from "@/components/ui/section";
import { DoctorPortrait } from "@/components/ui/doctor-portrait";
import { AppointmentCta } from "@/components/sections/appointment-cta";

export async function generateMetadata({ params }: PageProps<"/[lang]/a-propos">): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  return pageMetadata(locale, dict, "about");
}

function Timeline({ title, icon: Icon, items, locale }: { title: string; icon: typeof Award; items: TimelineEntry[]; locale: Locale }) {
  if (!items.length) return null;
  return (
    <div data-reveal>
      <h3 className="flex items-center gap-3 text-2xl">
        <span className="grid size-10 place-items-center rounded-full bg-sage-soft text-sage-deep">
          <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
        </span>
        {title}
      </h3>
      <ol className="mt-6 space-y-6 border-s border-line ps-6">
        {items.map((item, i) => (
          <li key={i} className="relative">
            <span aria-hidden="true" className="absolute -start-[1.85rem] top-2 size-2.5 rounded-full border-2 border-ivory bg-rose" />
            <p className="text-sm font-medium text-rose">{item.period}</p>
            <p className="mt-1 text-lg text-charcoal">{item.title[locale]}</p>
            <p className="text-muted">{item.place[locale]}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default async function AboutPage({ params }: PageProps<"/[lang]/a-propos">) {
  const { locale, dict } = await resolvePage(params);
  const t = dict.about;
  const { doctor } = siteConfig;

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={doctor.name[locale]} intro={t.intro}>
        <p className="mt-4 text-sm font-medium uppercase tracking-[0.18em] text-rose rtl:tracking-normal rtl:text-base">
          {doctor.title[locale]}
        </p>
      </PageHeader>

      <Section className="pt-0 sm:pt-0 lg:pt-0" labelledBy="bio-title">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28" data-reveal>
              <DoctorPortrait locale={locale} placeholderLabel={dict.common.placeholderPhoto} priority className="shadow-lift" />
            </div>
          </div>
          <div className="space-y-16 lg:col-span-7">
            <div data-reveal>
              <h2 id="bio-title" className="text-3xl sm:text-4xl">
                {t.bioTitle}
              </h2>
              <div className="mt-6 space-y-5 text-lg text-muted">
                {doctor.biography[locale].map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
            <Timeline title={t.educationTitle} icon={GraduationCap} items={doctor.education} locale={locale} />
            <Timeline title={t.certificationsTitle} icon={Award} items={doctor.certifications} locale={locale} />
            <Timeline title={t.experienceTitle} icon={Briefcase} items={doctor.experience} locale={locale} />
          </div>
        </div>
      </Section>

      <Section tone="beige" labelledBy="philosophy-title">
        <SectionHeading id="philosophy-title" eyebrow={t.philosophyEyebrow} title={t.philosophyTitle} />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2">
          {t.philosophy.map((item, i) => (
            <li
              key={item.title}
              data-reveal
              style={{ "--reveal-delay": `${(i % 2) * 90}ms` } as React.CSSProperties}
              className="rounded-3xl border border-line bg-ivory p-8 sm:p-10"
            >
              <span className="font-serif text-lg italic text-rose" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-2xl">{item.title}</h3>
              <p className="mt-3 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <div className="py-3">
        <AppointmentCta locale={locale} dict={dict} title={t.ctaTitle} description={t.ctaText} />
      </div>
    </>
  );
}
