import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { CtaBand } from "@/components/cta-band";

export const metadata: Metadata = {
  title: "Client Results",
  description:
    "How KOV Technologies supports clients: a long-running SAP team built for a large infrastructure company.",
  alternates: { canonical: "/testimonials/" },
};

export default function TestimonialsPage() {
  return (
    <>
      <section className="hero-gradient">
        <Container className="py-20 lg:py-24">
          <div className="max-w-3xl">
            <span className="eyebrow mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-flame" /> Client results
            </span>
            <h1 className="text-4xl font-extrabold leading-tight text-cobalt sm:text-5xl">
              Work that lasts
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate">
              We keep client names private. Here is one engagement we can share.
            </p>
          </div>
        </Container>
      </section>
      <section className="py-20">
        <Container>
          <article className="max-w-3xl rounded-2xl border border-ink/8 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-cobalt">A dedicated SAP team for a large infrastructure company</h2>
            <p className="mt-4 leading-relaxed text-slate">
              For more than five years, KOV has provided a team of 5–6 SAP resources, including SAP ABAP and SAP Fiori
              specialists, to a large infrastructure company. The team helped build the client&apos;s SAP landscape from
              the ground up and continues to support it.
            </p>
          </article>
        </Container>
      </section>
      <CtaBand title="Need a team like this?" subtitle="Tell us what you need and we will come back with options." cta="Talk to us" />
    </>
  );
}
