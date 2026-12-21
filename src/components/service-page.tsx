import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/section";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { Icon } from "@/components/icon";
import { SAP_CASE, SITE_URL, titleForHref, type Bucket, type ServicePage } from "@/content/site";

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate">
      {items.map((c, i) => (
        <span key={i}>
          {i > 0 && <span className="mx-2 text-ink/30">/</span>}
          {c.href ? <Link href={c.href} className="hover:text-cobalt">{c.label}</Link> : <span className="text-cobalt">{c.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function ProofCard() {
  return (
    <section className="py-20">
      <Container>
        <div className="mx-auto max-w-3xl rounded-2xl border border-cobalt/10 bg-mist p-8">
          <span className="eyebrow mb-3"><span className="h-1.5 w-1.5 rounded-full bg-flame" /> Proof</span>
          <h2 className="text-xl font-bold text-cobalt">{SAP_CASE.title}</h2>
          <p className="mt-3 leading-relaxed text-slate">{SAP_CASE.summary}</p>
          <Link href="/case-studies/" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-flame">
            Read the case study <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

export function ServicePageView({ bucket, page: s }: { bucket: Bucket; page: ServicePage }) {
  const url = `${SITE_URL}/services/${bucket.slug}/${s.slug}/`;
  const steps = s.steps ?? bucket.defaultSteps;
  const ld = [
    { "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.metaDescription, url, areaServed: "Worldwide",
      provider: { "@type": "Organization", name: "KOV Technologies", url: SITE_URL } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services/` },
      { "@type": "ListItem", position: 3, name: bucket.title, item: `${SITE_URL}/services/${bucket.slug}/` },
      { "@type": "ListItem", position: 4, name: s.title, item: url } ] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  return (
    <>
      <JsonLd data={ld} />
      <section className="hero-gradient">
        <Container className="py-16 lg:py-20">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: bucket.title, href: `/services/${bucket.slug}/` }, { label: s.title }]} />
          <div className="max-w-3xl">
            <span className="eyebrow mb-5"><span className="h-1.5 w-1.5 rounded-full bg-flame" /> {bucket.title}</span>
            <h1 className="text-4xl font-extrabold leading-tight text-cobalt sm:text-5xl">{s.headline}</h1>
            <p className="mt-6 text-lg leading-relaxed text-slate">{s.subline}</p>
            <div className="mt-8"><Button href="/contact/" variant="cta" withArrow>Book a call</Button></div>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold text-cobalt">The problem</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate">{s.problem}</p>
          </div>
        </Container>
      </section>

      <section className="border-y border-ink/8 bg-mist py-20">
        <Container>
          <SectionHeading eyebrow="What you get" title={s.title} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {s.gets.map((g) => (
              <div key={g.title} className="rounded-2xl border border-ink/8 bg-white p-6 shadow-sm">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-flame-50 text-flame"><Icon name={g.icon} className="h-5 w-5" /></span>
                <h3 className="mt-4 text-base font-bold text-cobalt">{g.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{g.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <h2 className="text-center text-2xl font-bold text-cobalt">{s.scope.title}</h2>
          <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-3">
            {s.scope.tags.map((t) => (
              <li key={t} className="rounded-full border border-cobalt/15 bg-white px-4 py-2 text-sm font-semibold text-cobalt">{t}</li>
            ))}
          </ul>
        </Container>
      </section>

      {s.modules && (
        <section id={s.modules.id} className="scroll-mt-24 border-y border-ink/8 bg-mist py-20">
          <Container>
            <SectionHeading eyebrow={s.modules.title} title={`${s.modules.title} at KOV`} intro={s.modules.intro} />
            <ul className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {s.modules.items.map((m) => (
                <li key={m.title} className="flex gap-3 rounded-xl border border-ink/8 bg-white p-4">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-flame-50 text-flame"><Check className="h-4 w-4" /></span>
                  <span><span className="block text-sm font-bold text-cobalt">{m.title}</span><span className="text-sm text-slate">{m.text}</span></span>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section className="section-dark py-20">
        <Container>
          <SectionHeading eyebrow="How it works" title="Four steps" dark />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((st, i) => (
              <li key={st.title} className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <span className="font-display text-3xl font-extrabold text-flame">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-bold text-white">{st.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cobalt-100">{st.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {s.proof === "sap" && <ProofCard />}

      <section className="py-16">
        <Container>
          <h2 className="text-2xl font-bold text-cobalt">Related services</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {s.related.map((h) => (
              <Link key={h} href={`${h}/`} className="group flex items-center justify-between rounded-2xl border border-ink/8 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <span className="font-bold text-cobalt">{titleForHref(h)}</span>
                <ArrowRight className="h-5 w-5 text-flame transition group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-ink/8 py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionHeading eyebrow="FAQ" title="Questions we hear" />
            <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
              {s.faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                    <span className="text-base font-semibold text-cobalt">{f.q}</span>
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cobalt-50 text-cobalt transition group-open:rotate-45"><span className="text-lg leading-none">+</span></span>
                  </summary>
                  <p className="mt-4 leading-relaxed text-slate">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CtaBand title={s.headline} subtitle="Tell us what you need and we will come back with a plan." cta="Book a call" />
    </>
  );
}
