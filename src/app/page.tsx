import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/section";
import { CtaBand } from "@/components/cta-band";
import { HeroIllustration } from "@/components/hero-illustration";
import { Icon } from "@/components/icon";
import { BUCKETS, SAP_CASE } from "@/content/site";
import { POSTS_BY_DATE } from "@/content/blog";

const WHY = [
  { t: "One partner, not six suppliers", d: "People, products and services from one team that answers for the whole job." },
  { t: "From one laptop to the full IT stack", d: "We work with a single device order and with multi-year programmes." },
  { t: "Plain talk", d: "Clear scope, clear terms and straight answers about what will and will not work." },
  { t: "India-based team serving clients worldwide", d: "Skilled people working to your schedule and your tools." },
];

export default function HomePage() {
  return (
    <>
      <section className="hero-gradient">
        <Container className="grid items-center gap-10 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <span className="eyebrow mb-5"><span className="h-1.5 w-1.5 rounded-full bg-flame" /> Secure. Compliant. Resilient.</span>
            <h1 className="text-4xl font-extrabold leading-[1.05] text-cobalt sm:text-5xl lg:text-6xl">Everything IT. One accountable partner.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate">Hardware, software, security and the people to run it, for clients worldwide.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact/" variant="cta" withArrow>Talk to us</Button>
              <Button href="/services/" variant="outline">Explore services</Button>
            </div>
          </div>
          <div className="relative hidden md:block"><HeroIllustration /></div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Services" title="Six ways we help" intro="Use one, or combine them. Each part stands on its own." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BUCKETS.map((b) => (
              <Link key={b.slug} href={`/services/${b.slug}/`} className="group flex flex-col rounded-2xl border border-ink/8 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-cobalt/20 hover:shadow-lg">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cobalt-50 text-cobalt"><Icon name={b.icon} className="h-6 w-6" /></span>
                <h3 className="mt-5 text-lg font-bold text-cobalt">{b.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{b.short}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-flame">Explore <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-ink/8 bg-mist py-20">
        <Container>
          <SectionHeading eyebrow="Why KOV" title="What working with us looks like" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((w) => (
              <div key={w.t} className="rounded-2xl border border-ink/8 bg-white p-6 shadow-sm">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-flame-50 text-flame"><Check className="h-4 w-4" /></span>
                <h3 className="mt-4 font-bold text-cobalt">{w.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{w.d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="mx-auto max-w-3xl rounded-2xl border border-cobalt/10 bg-white p-8 shadow-sm">
            <span className="eyebrow mb-3"><span className="h-1.5 w-1.5 rounded-full bg-flame" /> Proof</span>
            <h2 className="text-2xl font-bold text-cobalt">{SAP_CASE.title}</h2>
            <p className="mt-3 leading-relaxed text-slate">{SAP_CASE.summary}</p>
            <Link href="/case-studies/" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-flame">Read the case study <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </Container>
      </section>

      <section className="section-dark py-16">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">Run a security firm? Add incident response capacity.</h2>
              <p className="mt-3 text-cobalt-100">Forensics and recovery specialists who work under your brand and leave the client with you.</p>
            </div>
            <Button href="/partners/incident-response/" variant="cta" withArrow>See the partner programme</Button>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Insights" title="From the blog" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {POSTS_BY_DATE.slice(0, 3).map((p) => (
              <Link key={p.slug} href={`/${p.slug}/`} className="rounded-2xl border border-ink/8 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <h3 className="font-bold leading-snug text-cobalt">{p.title}</h3>
                <p className="mt-3 text-sm text-slate">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title="Tell us what you need" subtitle="Hardware, software, security or people. One conversation is enough to get started." cta="Talk to us" />
    </>
  );
}
