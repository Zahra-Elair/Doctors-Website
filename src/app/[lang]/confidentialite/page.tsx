import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { resolvePage } from "@/lib/page-params";
import { fill } from "@/lib/i18n-helpers";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/legal-page";

export async function generateMetadata({ params }: PageProps<"/[lang]/confidentialite">): Promise<Metadata> {
  const { locale, dict } = await resolvePage(params);
  return pageMetadata(locale, dict, "privacy");
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/confidentialite">) {
  const { dict } = await resolvePage(params);
  const vars = { email: siteConfig.contact.email ?? `[${dict.common.toConfirm}]` };
  return (
    <LegalPage
      eyebrow={dict.footer.legal}
      title={dict.privacy.title}
      updated={dict.privacy.updated}
      intro={dict.privacy.intro}
      sections={dict.privacy.sections.map((s) => ({ title: s.title, body: s.body.map((p) => fill(p, vars)) }))}
    />
  );
}
