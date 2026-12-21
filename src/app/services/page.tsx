import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icon";
import { BUCKETS } from "@/content/site";

export const metadata: Metadata = {
  title: "IT Services: People, Hardware, Infrastructure, Managed, Security, Cloud",
  description: "Everything IT from one accountable partner: people, hardware and software, infrastructure, managed services, security, and cloud, apps and AI.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="hero-gradient">
        <Container className="py-20 lg:py-24">
          <div className="max-w-3xl">
            <span className="eyebrow mb-5"><span className="h-1.5 w-1.5 rounded-full bg-flame" /> Services</span>
            <h1 className="text-4xl font-extrabold leading-tight text-cobalt sm:text-5xl">Everything IT, in six parts</h1>
            <p className="mt-6 text-lg leading-relaxed text-slate">Pick the part you need. Each one stands on its own, and they work together when you need more than one.</p>
          </div>
        </Container>
      </section>
      <section className="py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BUCKETS.map((b) => (
              <Link key={b.slug} href={`/services/${b.slug}/`} className="group flex flex-col rounded-2xl border border-ink/8 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-cobalt/20 hover:shadow-lg">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cobalt-50 text-cobalt"><Icon name={b.icon} className="h-6 w-6" /></span>
                <h2 className="mt-5 text-xl font-bold text-cobalt">{b.title}</h2>
                <p className="mt-2 text-sm text-slate">{b.short}</p>
                <ul className="mt-4 flex-1 space-y-1 text-sm text-slate">
                  {b.pages.map((p) => <li key={p.slug}>{p.title}</li>)}
                </ul>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-flame">Explore <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand title="Not sure which part you need?" subtitle="Tell us what you are trying to do and we will point you to the right place." cta="Talk to us" />
    </>
  );
}
