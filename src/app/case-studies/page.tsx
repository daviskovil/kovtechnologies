import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { CtaBand } from "@/components/cta-band";
import { SAP_CASE } from "@/content/site";

export const metadata: Metadata = {
  title: "Case Studies | KOV Technologies",
  description: "Real engagements: how KOV built and kept a dedicated SAP team for a large infrastructure company.",
  alternates: { canonical: "/case-studies/" },
};

export default function CaseStudiesPage() {
  const c = SAP_CASE;
  return (
    <>
      <section className="hero-gradient">
        <Container className="py-20 lg:py-24">
          <div className="max-w-3xl">
            <span className="eyebrow mb-5"><span className="h-1.5 w-1.5 rounded-full bg-flame" /> Case studies</span>
            <h1 className="text-4xl font-extrabold leading-tight text-cobalt sm:text-5xl">Work that lasts</h1>
            <p className="mt-6 text-lg leading-relaxed text-slate">We keep client names private. Here is what we can share.</p>
          </div>
        </Container>
      </section>
      <section className="py-20">
        <Container>
          <article className="mx-auto max-w-3xl rounded-2xl border border-ink/8 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-cobalt">{c.title}</h2>
            <dl className="mt-6 space-y-5">
              {([["Challenge", c.challenge], ["Approach", c.approach], ["Results", c.results]] as const).map(([k, v]) => (
                <div key={k}><dt className="text-xs font-bold uppercase tracking-wider text-flame">{k}</dt><dd className="mt-1 leading-relaxed text-slate">{v}</dd></div>
              ))}
            </dl>
          </article>
        </Container>
      </section>
      <CtaBand title="Need a team like this?" subtitle="Tell us what you need and we will come back with options." cta="Talk to us" />
    </>
  );
}
