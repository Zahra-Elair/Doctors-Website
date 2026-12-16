import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatAddress, mailHref, telHref, whatsappHref } from "@/lib/contact";
import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { cn } from "@/lib/utils";

type Common = Dictionary["common"];

function Pending({ label }: { label: string }) {
  return <span className="italic text-muted/80">{label}</span>;
}

export function ContactDetails({ t, className, whatsappMessage }: { t: Common; className?: string; whatsappMessage?: string }) {
  const { contact } = siteConfig;
  const address = formatAddress();
  const wa = whatsappHref(whatsappMessage);

  const items = [
    {
      icon: Phone,
      label: t.phone,
      value: telHref ? (
        <a href={telHref} className="hover:text-rose" dir="ltr">
          {contact.phoneDisplay ?? contact.phone}
        </a>
      ) : (
        <Pending label={t.toConfirm} />
      ),
    },
    {
      icon: WhatsAppIcon,
      label: t.whatsapp,
      value: wa ? (
        <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-rose">
          {t.writeWhatsapp}
        </a>
      ) : (
        <Pending label={t.toConfirm} />
      ),
    },
    {
      icon: Mail,
      label: t.email,
      value: mailHref ? (
        <a href={mailHref} className="break-all hover:text-rose">
          {contact.email}
        </a>
      ) : (
        <Pending label={t.toConfirm} />
      ),
    },
    {
      icon: MapPin,
      label: t.address,
      value: address ? <address className="not-italic">{address}</address> : <Pending label={t.toConfirm} />,
    },
  ];

  return (
    <dl className={cn("grid gap-6", className)}>
      {items.map(({ icon: Icon, label, value }) => (
        <div key={label} className="flex gap-4">
          <dt className="contents">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sage-soft text-sage-deep">
              <Icon className="size-[1.15rem]" aria-hidden="true" />
            </span>
            <span className="sr-only">{label}</span>
          </dt>
          <dd className="flex flex-col pt-0.5">
            <span aria-hidden="true" className="text-xs uppercase tracking-[0.16em] text-muted rtl:tracking-normal">
              {label}
            </span>
            <span className="mt-0.5 text-[1.02rem] text-charcoal">{value}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function OpeningHoursList({ t, className, light }: { t: Common; className?: string; light?: boolean }) {
  return (
    <div className={className}>
      <p className={cn("mb-4 flex items-center gap-2 font-medium", light ? "text-ivory" : "text-charcoal")}>
        <Clock className="size-4" aria-hidden="true" />
        {t.openingHours}
      </p>
      <dl className="divide-y divide-current/10">
        {siteConfig.openingHours.map((row) => (
          <div key={row.days} className={cn("flex justify-between gap-6 py-2.5 text-[0.95rem]", light ? "text-ivory/80" : "text-ink")}>
            <dt>{t.days[row.days]}</dt>
            <dd dir={row.hours && row.hours !== "closed" ? "ltr" : undefined} className={cn(!row.hours && "italic opacity-70")}>
              {row.hours === "closed" ? t.closed : (row.hours ?? t.toConfirm)}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
