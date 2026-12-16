import { Quote } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { siteConfig } from "@/config/site";
import { Section, SectionHeading } from "@/components/ui/section";

/** Rendered only when authentic, authorized testimonials exist in the config. */
export function Testimonials({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items = siteConfig.testimonials;
  if (!items.length) return null;
  const t = dict.home.testimonials;
  return (
    <Section tone="sage" labelledBy="testimonials-title">
      <SectionHeading id="testimonials-title" eyebrow={t.eyebrow} title={t.title} align="center" />
      <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <li key={i} data-reveal className="flex flex-col rounded-3xl bg-ivory p-8 shadow-soft">
            <Quote className="size-7 text-rose/60 rtl:-scale-x-100" aria-hidden="true" />
            <blockquote className="mt-5 flex-1 font-serif text-xl leading-relaxed text-charcoal">
              {item.text[locale]}
            </blockquote>
            <p className="mt-6 text-sm font-medium text-muted">— {item.author}</p>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-center text-xs text-muted">{t.note}</p>
    </Section>
  );
}
