import { Container } from "@/components/ui/container";
import { PageHeader } from "./page-header";

export function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  intro?: string;
  sections: { title: string; body: string[] }[];
}) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} intro={intro} />
      <Container className="pb-24">
        <div className="max-w-3xl">
          <p className="text-sm text-muted">{updated}</p>
          <div className="mt-10 space-y-12">
            {sections.map((s) => (
              <section key={s.title}>
                <h2 className="text-2xl sm:text-3xl">{s.title}</h2>
                <div className="mt-4 space-y-3 text-muted">
                  {s.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}
