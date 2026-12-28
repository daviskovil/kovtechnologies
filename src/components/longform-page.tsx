import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { Icon } from "@/components/icon";
import { Breadcrumbs, ProofCard } from "@/components/service-page";
import { SITE_URL, titleForHref, type Block } from "@/content/site";
import type { Longform } from "@/lib/longform";

export function LongformPage({
  path, crumbs, eyebrow, headline, subline, name, description, cards, doc, related, proof,
}: {
  path: string;
  crumbs: { label: string; href?: string }[];
  eyebrow: string; headline: string; subline: string; name: string; description: string;
  cards: (Block & { href?: string })[];
  doc: Longform;
  related: string[];
  proof?: boolean;
}) {
  const url = `${SITE_URL}${path}`;
  const ld = [
    { "@context": "https://schema.org", "@type": "Service", name, description, url, areaServed: "Worldwide",
      provider: { "@type": "Organization", name: "KOV Technologies", url: SITE_URL } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem", position: i + 1, name: c.label, item: c.href ? `${SITE_URL}${c.href}` : url })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: doc.faqs.map((f) => ({
      "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const toc = [...doc.toc, { id: "faq", title: "Frequently asked questions" }];

  return (
    <>
      <JsonLd data={ld} />
      <section className="hero-gradient">
        <Container className="py-16 lg:py-20">
          <Breadcrumbs items={crumbs} />
          <div className="max-w-3xl">
            <span className="eyebrow mb-5"><span className="h-1.5 w-1.5 rounded-full bg-flame" /> {eyebrow}</span>
            <h1 className="text-4xl font-extrabold leading-tight text-cobalt sm:text-5xl">{headline}</h1>
            <p className="mt-6 text-lg leading-relaxed text-slate">{subline}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact/" variant="cta" withArrow>Book a call</Button>
              <a href={`#${doc.toc[0]?.id}`} className="inline-flex items-center rounded-full border border-cobalt/25 px-6 py-3 text-sm font-semibold text-cobalt hover:bg-cobalt/5">Read the guide</a>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-ink/8 bg-mist py-14">
        <Container>
          <div className={`grid gap-5 sm:grid-cols-2 ${cards.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {cards.map((c) => {
              const inner = (
                <>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-flame-50 text-flame"><Icon name={c.icon} className="h-5 w-5" /></span>
                  <h2 className="mt-4 text-base font-bold text-cobalt">{c.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{c.text}</p>
                </>
              );
              const cls = "rounded-2xl border border-ink/8 bg-white p-6 shadow-sm";
              return c.href
                ? <Link key={c.title} href={c.href} className={`${cls} transition hover:-translate-y-1 hover:shadow-lg`}>{inner}</Link>
                : <div key={c.title} className={cls}>{inner}</div>;
            })}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[260px_minmax(0,1fr)]">
            <aside className="hidden lg:block">
              <div className="sticky top-24 flex max-h-[calc(100vh-7rem)] flex-col">
                <p className="text-xs font-bold uppercase tracking-wider text-flame">On this page</p>
                <ul className="mt-3 min-h-0 overflow-y-auto border-l border-ink/10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {toc.map((t) => <li key={t.id}><a href={`#${t.id}`} title={t.title} className="block truncate py-[3px] pl-4 text-[0.8125rem] leading-5 text-slate hover:text-cobalt">{t.title}</a></li>)}
                </ul>
                <Link href="/contact/" className="mt-4 inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-cta px-5 py-2.5 text-sm font-semibold text-white">Book a call <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </aside>
            <article className="min-w-0 max-w-4xl">
              <div className="longform" dangerouslySetInnerHTML={{ __html: doc.html }} />
              <h2 id="faq" className="mt-14 scroll-mt-28 border-t border-ink/8 pt-10 text-3xl font-extrabold text-cobalt">Frequently asked questions</h2>
              <div className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
                {doc.faqs.map((f) => (
                  <details key={f.q} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                      <span className="font-semibold text-cobalt">{f.q}</span>
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cobalt-50 text-lg leading-none text-cobalt transition group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-4 leading-relaxed text-slate">{f.a}</p>
                  </details>
                ))}
              </div>
            </article>
          </div>
        </Container>
      </section>

      {proof && <ProofCard />}

      <section className="border-t border-ink/8 py-16">
        <Container>
          <h2 className="text-2xl font-bold text-cobalt">Related services</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {related.map((h) => (
              <Link key={h} href={`${h}/`} className="group flex items-center justify-between rounded-2xl border border-ink/8 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <span className="font-bold text-cobalt">{titleForHref(h)}</span>
                <ArrowRight className="h-5 w-5 text-flame transition group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title={headline} subtitle="Tell us what you need and we will come back with a plan." cta="Book a call" />
    </>
  );
}
