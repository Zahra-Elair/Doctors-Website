import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { JsonLd, pageMetadata, practiceJsonLd } from "@/lib/seo";
import { Hero } from "@/components/sections/home/hero";
import { Intro } from "@/components/sections/home/intro";
import { ServicesPreview } from "@/components/sections/home/services-preview";
import { AboutPreview } from "@/components/sections/home/about-preview";
import { WhyChoose } from "@/components/sections/home/why-choose";
import { AppointmentCta } from "@/components/sections/appointment-cta";
import { Testimonials } from "@/components/sections/home/testimonials";
import { Location } from "@/components/sections/home/location";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMetadata(lang, await getDictionary(lang), "home");
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <JsonLd data={practiceJsonLd(lang, dict)} />
      <Hero locale={lang} dict={dict} />
      <Intro dict={dict} />
      <ServicesPreview locale={lang} dict={dict} />
      <AboutPreview locale={lang} dict={dict} />
      <WhyChoose dict={dict} />
      <AppointmentCta locale={lang} dict={dict} />
      <Testimonials locale={lang} dict={dict} />
      <Location locale={lang} dict={dict} />
    </>
  );
}
