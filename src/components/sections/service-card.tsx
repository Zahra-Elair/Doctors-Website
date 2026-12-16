import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { serviceIcons, type ServiceIconName } from "@/components/icons/service-icons";
import { cn } from "@/lib/utils";

export function ServiceCard({
  icon,
  title,
  text,
  href,
  linkLabel,
  delay = 0,
  className,
}: {
  icon: ServiceIconName;
  title: string;
  text: string;
  href?: string;
  linkLabel?: string;
  delay?: number;
  className?: string;
}) {
  const Icon = serviceIcons[icon];
  const body = (
    <>
      <span className="grid size-14 place-items-center rounded-2xl bg-blush-soft text-rose transition-colors duration-500 group-hover:bg-blush">
        <Icon className="size-6" strokeWidth={1.4} aria-hidden="true" />
      </span>
      <h3 className="mt-7 text-2xl">{title}</h3>
      <p className="mt-3 flex-1 text-muted">{text}</p>
      {href && linkLabel && (
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-sage-deep">
          {linkLabel}
          <ArrowRight
            className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            aria-hidden="true"
          />
        </span>
      )}
    </>
  );
  const cls = cn(
    "group relative flex h-full flex-col rounded-3xl border border-line bg-white/70 p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-blush hover:shadow-lift sm:p-8",
    className,
  );
  return (
    <div data-reveal style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties} className="h-full">
      {href ? (
        <Link href={href} className={cls} aria-label={`${title} — ${linkLabel}`}>
          {body}
        </Link>
      ) : (
        <div className={cls}>{body}</div>
      )}
    </div>
  );
}
