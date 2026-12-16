import { Ear, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";
import { Section, SectionHeading } from "@/components/ui/section";

const icons = [Ear, HeartHandshake, ShieldCheck, Sparkles];

export function Intro({ dict }: { dict: Dictionary }) {
  const t = dict.home.intro;
  return (
    <Section tone="beige" labelledBy="intro-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading id="intro-title" eyebrow={t.eyebrow} title={t.title} />
        </div>
        <div className="space-y-5 text-lg text-muted lg:col-span-7 lg:pt-12" data-reveal>
          {t.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
      <ul className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {t.pillars.map((p, i) => {
          const Icon = icons[i % icons.length];
          return (
            <li
              key={p.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
              className="bg-ivory p-8"
            >
              <Icon className="size-6 text-rose" strokeWidth={1.4} aria-hidden="true" />
              <h3 className="mt-6 text-2xl">{p.title}</h3>
              <p className="mt-2 text-muted">{p.text}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
