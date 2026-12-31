import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { Banner, Cards, Explain, Faqs, PageHero, Section, Stepper, meta, serviceLd } from "@/components/visuals";
import { BotDiagram, PodGovernance } from "@/components/schematics";
import { PODS } from "@/content/navigation";
import { POD_PAGES } from "@/content/pods";
import { cn } from "@/lib/utils";

export const dynamicParams = false;
export const generateStaticParams = () => POD_PAGES.map((p) => ({ pod: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ pod: string }> }) {
  const { pod } = await params;
  const p = POD_PAGES.find((x) => x.slug === pod);
  return p ? meta(p.title, p.description, `/engineering-pods/${p.slug}/`, `pod-${p.slug}`) : {};
}

export default async function Page({ params }: { params: Promise<{ pod: string }> }) {
  const { pod } = await params;
  const p = POD_PAGES.find((x) => x.slug === pod);
  if (!p) notFound();
  return (
    <>
      <JsonLd data={serviceLd(p.title, p.description, `/engineering-pods/${p.slug}/`)} />
      <PageHero eyebrow={p.title} title={p.h1} sub={p.sub} tags={p.tags}
        visual={<div className="rounded-3xl bg-mist p-5">{p.visual === "bot" ? <BotDiagram /> : <PodGovernance />}</div>} />
      <nav aria-label="Engineering pods" className="border-y border-ink/10 bg-white">
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 sm:px-8">
          {PODS.map((m) => <li key={m.href} className="shrink-0"><Link href={m.href} aria-current={m.href.includes(p.slug) ? "page" : undefined}
            className={cn("block rounded-full px-4 py-2 text-sm font-semibold", m.href.includes(p.slug) ? "bg-cobalt text-white" : "bg-mist text-ink hover:text-cobalt")}>{m.title}</Link></li>)}
        </ul>
      </nav>
      <Explain title="Why a pod" paras={p.about} />
      <Section tone="mist" title="What the pod does"><Cards cards={p.cards} /></Section>
      <Section title={p.visual === "bot" ? "Build, operate, transfer" : "How a pod starts"}><Stepper steps={p.steps} /></Section>
      <Section tone="mist" title="Common questions"><div className="max-w-3xl"><Faqs faqs={p.faqs} /></div></Section>
      <Section title="Go deeper">
        <ul className="grid gap-4 sm:grid-cols-3">
          {p.links.map(([l, h]) => <li key={h}><Link href={h} className="flex items-center justify-between rounded-xl border border-ink/10 p-5 font-bold text-cobalt hover:border-cobalt">{l}<ArrowRight className="h-4 w-4 text-flame" /></Link></li>)}
        </ul>
      </Section>
      <Banner />
    </>
  );
}
