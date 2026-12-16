import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/section";
import { Blob, Botanical } from "@/components/ui/botanical";

export function PageHeader({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-10 sm:pb-20 sm:pt-16 lg:pb-24">
      <Blob className="absolute -end-48 -top-56 size-[36rem] text-blush-soft" />
      <Botanical className="absolute end-[8%] top-6 hidden h-72 text-sage/45 md:block" />
      <Container className="relative">
        <div className="max-w-3xl">
          <div className="animate-fade-up">
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
          <h1 className="animate-fade-up text-[2.6rem] leading-[1.08] [animation-delay:80ms] sm:text-6xl lg:text-[4.2rem] rtl:leading-[1.4]">
            {title}
          </h1>
          {intro && <p className="mt-6 max-w-2xl animate-fade-up text-lg text-muted [animation-delay:160ms] sm:text-xl">{intro}</p>}
          {children && <div className="animate-fade-up [animation-delay:220ms]">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
