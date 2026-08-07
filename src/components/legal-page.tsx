import { Container } from "@/components/ui/container";
import { CtaBand } from "@/components/cta-band";

export type LegalSection = {
  id: string;
  heading: string;
  body: (string | { list: string[] })[];
};

export function LegalPage({
  eyebrow,
  title,
  effectiveDate,
  intro,
  sections,
  contactNote,
}: {
  eyebrow: string;
  title: string;
  effectiveDate: string;
  intro: string;
  sections: LegalSection[];
  contactNote?: string;
}) {
  return (
    <>
      <section className="hero-gradient">
        <Container className="py-20 lg:py-24">
          <div className="max-w-3xl">
            <span className="eyebrow mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-flame" /> {eyebrow}
            </span>
            <h1 className="text-4xl font-extrabold leading-tight text-cobalt sm:text-5xl">{title}</h1>
            <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-slate">
              Effective {effectiveDate}
            </p>
            <p className="mt-6 text-lg leading-relaxed text-slate">{intro}</p>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[280px_1fr]">
            {/* Table of contents */}
            <nav className="h-max rounded-2xl border border-ink/8 bg-mist p-6 lg:sticky lg:top-28">
              <p className="text-xs font-bold uppercase tracking-wider text-flame">On this page</p>
              <ul className="mt-4 space-y-2.5">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="flex gap-2 text-sm text-slate transition hover:text-cobalt"
                    >
                      <span className="text-cobalt/40">{String(i + 1).padStart(2, "0")}</span>
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Sections */}
            <div className="max-w-3xl space-y-14">
              {sections.map((s, i) => (
                <div key={s.id} id={s.id} className="scroll-mt-28">
                  <h2 className="flex items-baseline gap-3 text-2xl font-bold text-cobalt">
                    <span className="text-base font-bold text-flame">{String(i + 1).padStart(2, "0")}</span>
                    {s.heading}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {s.body.map((block, bi) =>
                      typeof block === "string" ? (
                        <p key={bi} className="leading-relaxed text-slate">
                          {block}
                        </p>
                      ) : (
                        <ul key={bi} className="space-y-2 pl-1">
                          {block.list.map((item, li) => (
                            <li key={li} className="flex items-start gap-3 leading-relaxed text-slate">
                              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-flame" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ),
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Questions about this policy?"
        subtitle={contactNote ?? "Reach out to our team and we'll be glad to help."}
        cta="Contact Us"
        href="/contact/"
      />
    </>
  );
}
