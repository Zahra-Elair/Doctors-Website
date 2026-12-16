import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { resolvePage } from "@/lib/page-params";
import { formatAddress } from "@/lib/contact";
import { fill } from "@/lib/i18n-helpers";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/legal-page";

export async function generateMetadata({ params }: PageProps<"/[lang]/mentions-legales">): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  return pageMetadata(locale, dict, "legal");
}

export default async function LegalNoticePage({ params }: PageProps<"/[lang]/mentions-legales">) {
  const { locale, dict } = await resolvePage(params);
  const tbc = `[${dict.common.toConfirm}]`;
  const vars = {
    doctor: siteConfig.legal.publisher ?? siteConfig.doctor.name[locale],
    title: siteConfig.doctor.title[locale],
    address: formatAddress() ?? tbc,
    phone: siteConfig.contact.phoneDisplay ?? siteConfig.contact.phone ?? tbc,
    email: siteConfig.contact.email ?? tbc,
    registration: siteConfig.legal.registrationNumber ?? tbc,
    host: siteConfig.legal.host ?? tbc,
  };
  return (
    <LegalPage
      eyebrow={dict.footer.legal}
      title={dict.legal.title}
      updated={dict.legal.updated}
      sections={dict.legal.sections.map((s) => ({ title: s.title, body: s.body.map((p) => fill(p, vars)) }))}
    />
  );
}
