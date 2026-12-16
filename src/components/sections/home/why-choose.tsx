import type { Dictionary } from "@/i18n/get-dictionary";
import { Section, SectionHeading } from "@/components/ui/section";
import { Botanical } from "@/components/ui/botanical";

export function WhyChoose({ dict }: { dict: Dictionary }) {
  const t = dict.home.why;
  return (
    <Section labelledBy="why-title" className="relative overflow-hidden">
      <Botanical className="absolute -end-10 top-10 hidden h-[26rem] text-sage/50 lg:block" />
      <SectionHeading id="why-title" eyebrow={t.eyebrow} title={t.title} />
      <ol className="mt-14 grid gap-x-10 gap-y-2 md:grid-cols-2 lg:grid-cols-3">
        {t.items.map((item, i) => (
          <li
            key={item.title}
            data-reveal
            style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as React.CSSProperties}
            className="border-t border-line py-8"
          >
            <span className="font-serif text-lg italic text-rose" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-2xl">{item.title}</h3>
            <p className="mt-3 text-muted">{item.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
