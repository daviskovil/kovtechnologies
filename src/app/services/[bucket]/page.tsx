import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { Icon } from "@/components/icon";
import { Breadcrumbs } from "@/components/service-page";
import { LongformPage } from "@/components/longform-page";
import { getLongform } from "@/lib/longform";
import { BUCKETS, SITE_URL, getBucket, type ServicePage } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => BUCKETS.map((b) => ({ bucket: b.slug }));

export async function generateMetadata({ params }: { params: Promise<{ bucket: string }> }): Promise<Metadata> {
  const { bucket } = await params;
  const b = getBucket(bucket);
  if (!b) return {};
  const path = `/services/${b.slug}/`;
  const og = `/og/${b.slug}.png`;
  return {
    title: b.seoTitle, description: b.metaDescription, alternates: { canonical: path },
    openGraph: { title: b.seoTitle, description: b.metaDescription, url: path, images: [{ url: og, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: b.seoTitle, description: b.metaDescription, images: [og] },
  };
}

function Card({ bucket, p }: { bucket: string; p: ServicePage }) {
  return (
    <Link href={`/services/${bucket}/${p.slug}/`} className="group flex flex-col rounded-2xl border border-ink/8 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-cobalt/20 hover:shadow-lg">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cobalt-50 text-cobalt"><Icon name={p.icon} className="h-5 w-5" /></span>
      <h3 className="mt-4 text-lg font-bold text-cobalt">{p.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{p.line}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-flame">Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
    </Link>
  );
}

export default async function BucketPage({ params }: { params: Promise<{ bucket: string }> }) {
  const { bucket } = await params;
  const b = getBucket(bucket);
  if (!b) notFound();
  const doc = getLongform(b.slug, "overview");
  if (doc) {
    return (
      <LongformPage
        path={`/services/${b.slug}/`}
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: b.title }]}
        eyebrow="Services" headline={b.title} subline={b.intro} name={b.title} description={b.metaDescription}
        cards={b.pages.map((p) => ({ icon: p.icon, title: p.title, text: p.line, href: `/services/${b.slug}/${p.slug}/` }))}
        doc={doc} related={["/services/cloud-apps-ai/enterprise-apps", "/services/managed-services", "/services/security"]} proof
      />
    );
  }
  const ld = [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services/` },
    { "@type": "ListItem", position: 3, name: b.title, item: `${SITE_URL}/services/${b.slug}/` }] }];
  const grouped = b.groups?.map((g) => ({ title: g.title, pages: g.pages.map((s) => b.pages.find((p) => p.slug === s)!).filter(Boolean) }));
  return (
    <>
      <JsonLd data={ld} />
      <section className="hero-gradient">
        <Container className="py-16 lg:py-20">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: b.title }]} />
          <div className="max-w-3xl">
            <span className="eyebrow mb-5"><span className="h-1.5 w-1.5 rounded-full bg-flame" /> Services</span>
            <h1 className="text-4xl font-extrabold leading-tight text-cobalt sm:text-5xl">{b.title}</h1>
            <p className="mt-4 text-xl font-semibold text-flame">{b.short}</p>
            <p className="mt-5 text-lg leading-relaxed text-slate">{b.intro}</p>
            <div className="mt-8"><Button href="/contact/" variant="cta" withArrow>Book a call</Button></div>
          </div>
        </Container>
      </section>
      <section className="py-20">
        <Container>
          {grouped ? (
            <div className="space-y-14">
              {grouped.map((g) => (
                <div key={g.title}>
                  <h2 className="text-2xl font-bold text-cobalt">{g.title}</h2>
                  <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{g.pages.map((p) => <Card key={p.slug} bucket={b.slug} p={p} />)}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{b.pages.map((p) => <Card key={p.slug} bucket={b.slug} p={p} />)}</div>
          )}
        </Container>
      </section>
      {b.model && (
        <section className="section-dark py-20">
          <Container>
            <h2 className="text-center text-3xl font-bold text-white">How we work</h2>
            <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {b.model.map((st, i) => (
                <li key={st.title} className="rounded-2xl border border-white/15 bg-white/5 p-6">
                  <span className="font-display text-3xl font-extrabold text-flame">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-lg font-bold text-white">{st.title}</h3>
                  <p className="mt-2 text-sm text-cobalt-100">{st.text}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      )}
      {b.advisory && (
        <section className="py-16">
          <Container>
            <div className="mx-auto max-w-3xl rounded-2xl border border-cobalt/10 bg-mist p-8">
              <h2 className="text-xl font-bold text-cobalt">{b.advisory.title}</h2>
              <p className="mt-3 leading-relaxed text-slate">{b.advisory.text}</p>
            </div>
          </Container>
        </section>
      )}
      {b.slug === "security" && (
        <section className="py-10">
          <Container>
            <p className="mx-auto max-w-3xl text-center text-slate">
              Are you a security firm that needs extra incident response capacity?{" "}
              <Link href="/partners/incident-response/" className="font-semibold text-flame">See our partner programme.</Link>
            </p>
          </Container>
        </section>
      )}
      <CtaBand title={`Talk to us about ${b.title.toLowerCase()}`} subtitle="Tell us what you need and we will come back with a plan." cta="Book a call" />
    </>
  );
}
