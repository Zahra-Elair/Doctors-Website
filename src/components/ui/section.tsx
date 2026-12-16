import { cn } from "@/lib/utils";
import { Container } from "./container";

const tones = {
  ivory: "bg-ivory",
  beige: "bg-beige",
  sage: "bg-sage-soft",
  blush: "bg-blush-soft",
  charcoal: "bg-charcoal text-ivory",
} as const;

export function Section({
  id,
  tone = "ivory",
  className,
  containerClassName,
  children,
  labelledBy,
}: {
  id?: string;
  tone?: keyof typeof tones;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("py-20 sm:py-24 lg:py-32", tones[tone], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "mb-5 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-sage-deep rtl:tracking-normal rtl:text-sm",
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-8 bg-sage" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = "start",
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  id?: string;
  align?: "start" | "center";
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div
      data-reveal
      className={cn("max-w-2xl", align === "center" && "mx-auto text-center [&>p:first-child]:justify-center", className)}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Tag
        id={id}
        className={cn(
          Tag === "h1" ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl lg:text-[2.75rem]",
        )}
      >
        {title}
      </Tag>
      {description && <p className="mt-5 text-lg text-muted">{description}</p>}
    </div>
  );
}
