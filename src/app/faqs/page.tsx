import { JsonLd } from "@/components/json-ld";
import { Banner, Faqs, PageHero, meta } from "@/components/visuals";
import { Container } from "@/components/ui/container";
import { FAQ_GROUPS } from "@/content/pillars";

export const metadata = meta("FAQs", "Engagement, pricing, AI and data security, engineering pods, GCC and MSP partnership questions.", "/faqs/", "faqs");

export default function Page() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ_GROUPS.flatMap((g) => g.faqs).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
      <PageHero eyebrow="FAQs" title="Straight answers." sub="What US and UK buyers ask us before they start." />
      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-[240px_1fr]">
          <nav aria-label="FAQ categories" className="h-max lg:sticky lg:top-24">
            <ul className="flex flex-wrap gap-2 lg:block lg:space-y-2">{FAQ_GROUPS.map((g, i) => <li key={g.title}><a href={`#g${i}`} className="block rounded-lg bg-mist px-4 py-2.5 text-sm font-semibold text-cobalt hover:bg-cobalt hover:text-white">{g.title}</a></li>)}</ul>
          </nav>
          <div className="max-w-3xl space-y-12">
            {FAQ_GROUPS.map((g, i) => <div key={g.title} id={`g${i}`} className="scroll-mt-24"><h2 className="mb-4 text-2xl font-extrabold text-ink">{g.title}</h2><Faqs faqs={g.faqs} schema={false} /></div>)}
          </div>
        </Container>
      </section>
      <Banner />
    </>
  );
}
