import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { enabledServices } from "@/config/site";
import { resolvePage } from "@/lib/page-params";
import { localePath, routes } from "@/lib/i18n-helpers";
import { pageMetadata } from "@/lib/seo";
import { serviceIcons } from "@/components/icons/service-icons";
import { PageHeader } from "@/components/sections/page-header";
import { Section } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";

export async function generateMetadata({ params }: PageProps<"/[lang]/soins">): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  return pageMetadata(locale, dict, "services");
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/soins">) {
  const { locale, dict } = await resolvePage(params);
  const t = dict.services;
  const appointmentHref = localePath(locale, routes.appointment);

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={t.title} intro={t.intro} />

      {/* Quick index */}
      <nav aria-label={t.eyebrow} className="border-y border-line bg-beige/60">
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-4 sm:flex-wrap sm:px-8 lg:px-10">
          {enabledServices.map((s) => (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                className="inline-flex rounded-full border border-line bg-ivory px-4 py-2 text-sm text-ink transition-colors hover:border-rose/40 hover:text-rose"
              >
                {t.items[s.id].title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Section className="pt-16 sm:pt-20 lg:pt-24">
        <ul className="grid gap-5 md:grid-cols-2">
          {enabledServices.map((s, i) => {
            const Icon = serviceIcons[s.icon];
            const item = t.items[s.id];
            return (
              <li
                key={s.id}
                id={s.id}
                data-reveal
                style={{ "--reveal-delay": `${(i % 2) * 80}ms` } as React.CSSProperties}
                className="group flex scroll-mt-28 flex-col rounded-3xl border border-line bg-white/70 p-8 shadow-soft transition-all duration-500 target:border-rose/50 target:ring-4 target:ring-blush/60 hover:shadow-lift sm:p-10"
              >
                <div className="flex items-start gap-5">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-blush-soft text-rose">
                    <Icon className="size-6" strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-2xl sm:text-[1.75rem]">{item.title}</h2>
                    <p className="mt-2 font-medium text-sage-deep">{item.short}</p>
                  </div>
                </div>
                <p className="mt-6 flex-1 text-muted">{item.details}</p>
                <Link
                  href={`${appointmentHref}?motif=${s.id}`}
                  className="mt-7 inline-flex items-center gap-2 self-start text-sm font-medium text-charcoal underline decoration-rose/40 underline-offset-[6px] transition-colors hover:decoration-rose"
                >
                  {dict.common.bookAppointment}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>

        <p className="mt-12 flex items-start gap-3 rounded-2xl bg-sage-soft p-5 text-sm text-ink" role="note">
          <Info className="mt-0.5 size-4 shrink-0 text-sage-deep" aria-hidden="true" />
          {t.disclaimer}
        </p>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-line bg-beige p-8 sm:flex-row sm:items-center sm:p-10" data-reveal>
          <div>
            <h2 className="text-2xl sm:text-3xl">{t.questionTitle}</h2>
            <p className="mt-2 text-muted">{t.questionText}</p>
          </div>
          <ButtonLink href={localePath(locale, routes.contact)} variant="secondary" className="shrink-0">
            {dict.nav.contact}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
