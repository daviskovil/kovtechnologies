import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/icon";
import { JsonLd } from "@/components/json-ld";
import { BOOKING_URL, EMAIL, SITE_URL } from "@/content/site";
import { cn } from "@/lib/utils";

export const btn = "inline-flex items-center justify-center gap-2 rounded-lg bg-flame px-6 py-3.5 text-sm font-bold text-white transition hover:bg-flame-600";
export const btnAlt = "inline-flex items-center justify-center gap-2 rounded-lg border-2 border-cobalt px-6 py-3 text-sm font-bold text-cobalt transition hover:bg-cobalt hover:text-white";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center gap-2 rounded-full border border-cobalt/20 bg-white px-3.5 py-1.5 text-xs font-bold text-cobalt"><span className="h-1.5 w-1.5 rounded-full bg-flame" />{children}</span>;
}

export function Tags({ tags, dark }: { tags: string[]; dark?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((t) => <li key={t} className={cn("rounded-full px-3 py-1 text-xs font-semibold", dark ? "bg-white/10 text-white" : "bg-mist text-cobalt")}>{t}</li>)}
    </ul>
  );
}

export function Section({ title, sub, tone, id, children }: { title: string; sub?: string; tone?: "mist" | "dark"; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-16 sm:py-20", tone === "mist" && "bg-mist", tone === "dark" && "bg-[#0a0d2b]")}>
      <Container>
        <div className="max-w-2xl">
          <h2 className={cn("text-3xl font-extrabold leading-tight sm:text-4xl", tone === "dark" ? "text-white" : "text-ink")}>{title}</h2>
          <span className="mt-3 block h-1 w-12 rounded-full bg-flame" />
          {sub && <p className={cn("mt-4 text-lg", tone === "dark" ? "text-cobalt-100/80" : "text-slate")}>{sub}</p>}
        </div>
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}

/** Short explanatory prose: heading on the left, paragraphs on the right. */
export function Explain({ title, paras, tone }: { title: string; paras: string[]; tone?: "mist" }) {
  return (
    <section className={cn("py-16", tone === "mist" && "bg-mist")}>
      <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="text-3xl font-extrabold leading-tight text-ink">{title}</h2>
          <span className="mt-3 block h-1 w-12 rounded-full bg-flame" />
        </div>
        <div className="space-y-4 text-base leading-relaxed text-slate">{paras.map((p) => <p key={p}>{p}</p>)}</div>
      </Container>
    </section>
  );
}

export type Node = { icon: string; title: string; text?: string; accent?: boolean };

/** Connected flowchart: horizontal on desktop, stacked on phones. */
export function Flow({ nodes, dark }: { nodes: Node[]; dark?: boolean }) {
  return (
    <ol className="flex flex-col items-stretch lg:flex-row">
      {nodes.map((n, i) => (
        <li key={n.title} className="flex flex-1 flex-col items-center lg:flex-row">
          {i > 0 && (
            <svg aria-hidden="true" viewBox="0 0 40 16" className="h-4 w-10 shrink-0 rotate-90 text-flame max-lg:my-2 lg:rotate-0">
              <path d="M2 8h30" stroke="currentColor" strokeWidth="2" strokeDasharray="5 4" className="kov-flow" /><path d="M28 2l9 6-9 6z" fill="currentColor" />
            </svg>
          )}
          <div className={cn("w-full flex-1 self-stretch rounded-2xl border-2 p-5 text-center", n.accent ? "border-flame bg-flame-50" : dark ? "border-white/15 bg-white/[0.05]" : "border-cobalt/15 bg-white")}>
            <span className={cn("mx-auto flex h-12 w-12 items-center justify-center rounded-xl", n.accent ? "bg-flame text-white" : "bg-cobalt text-white")}><Icon name={n.icon} className="h-6 w-6" /></span>
            <p className={cn("mt-3 font-display font-bold", dark && !n.accent ? "text-white" : "text-ink")}>{n.title}</p>
            {n.text && <p className={cn("mt-1 text-sm", dark && !n.accent ? "text-cobalt-100/70" : "text-slate")}>{n.text}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Stepper({ steps }: { steps: [string, string][] }) {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map(([t, d], i) => (
        <li key={t} className="relative pt-14">
          {i < steps.length - 1 && <span aria-hidden="true" className="absolute left-12 right-[-1.5rem] top-5 hidden h-0.5 bg-cobalt/20 lg:block" />}
          <span className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full bg-cobalt font-display text-sm font-extrabold text-white">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="text-lg font-bold text-ink">{t}</h3>
          <p className="mt-1 text-sm text-slate">{d}</p>
        </li>
      ))}
    </ol>
  );
}

export type CardData = { icon: string; title: string; text: string; tags?: string[]; href?: string };

export function Cards({ cards, cols = 3 }: { cards: CardData[]; cols?: 2 | 3 | 4 }) {
  return (
    <div className={cn("grid gap-5 sm:grid-cols-2", cols === 3 && "lg:grid-cols-3", cols === 4 && "lg:grid-cols-4")}>
      {cards.map((c) => {
        const inner = (
          <>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-flame-50 text-flame"><Icon name={c.icon} className="h-5 w-5" /></span>
            <h3 className="mt-4 text-lg font-bold text-ink">{c.title}</h3>
            <p className="mt-2 flex-1 text-sm text-slate">{c.text}</p>
            {c.tags && <div className="mt-4"><Tags tags={c.tags} /></div>}
            {c.href && <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-cobalt">Explore <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>}
          </>
        );
        const cls = "flex flex-col rounded-2xl border border-ink/10 bg-white p-6 shadow-sm";
        return c.href
          ? <Link key={c.title} href={c.href} className={cn(cls, "group transition hover:-translate-y-1 hover:border-cobalt/30 hover:shadow-lg")}>{inner}</Link>
          : <div key={c.title} className={cls}>{inner}</div>;
      })}
    </div>
  );
}

export function Faqs({ faqs, schema = true }: { faqs: [string, string][]; schema?: boolean }) {
  return (
    <>
      {schema && <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />}
      <div className="divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-white px-6">
        {faqs.map(([q, a]) => (
          <details key={q} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">{q}<Plus className="h-5 w-5 shrink-0 text-flame transition group-open:rotate-45" /></summary>
            <p className="mt-3 text-sm leading-relaxed text-slate">{a}</p>
          </details>
        ))}
      </div>
    </>
  );
}

export function PageHero({ eyebrow, title, sub, tags, visual, secondary }: {
  eyebrow: string; title: string; sub: string; tags?: string[]; visual?: React.ReactNode; secondary?: { label: string; href: string };
}) {
  return (
    <section className="hero-gradient">
      <Container className={cn("grid items-center gap-12 py-16 lg:py-20", visual && "lg:grid-cols-[1fr_1.05fr]")}>
        <div className="max-w-2xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] text-ink sm:text-5xl">{title}</h1>
          <p className="mt-5 text-lg text-slate">{sub}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={BOOKING_URL} className={btn}>Book a Call <ArrowRight className="h-4 w-4" /></Link>
            {secondary && <Link href={secondary.href} className={btnAlt}>{secondary.label}</Link>}
          </div>
          {tags && <div className="mt-7"><Tags tags={tags} /></div>}
        </div>
        {visual}
      </Container>
    </section>
  );
}

export function Banner() {
  return (
    <section className="section-dark py-16">
      <Container className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold text-white">Let&apos;s talk about your next delivery or AI mandate.</h2>
          <p className="mt-3 text-cobalt-100">A 30-minute conversation with our leadership team to map where Claude AI, dedicated pods or fractional governance can make an immediate impact.</p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-3">
          <Link href={BOOKING_URL} className={btn}>Book a Call <ArrowRight className="h-4 w-4" /></Link>
          <a href={`mailto:${EMAIL}`} className="text-sm font-semibold text-white underline underline-offset-4">{EMAIL}</a>
        </div>
      </Container>
    </section>
  );
}

export function serviceLd(name: string, description: string, path: string) {
  return { "@context": "https://schema.org", "@type": "Service", name, description, url: `${SITE_URL}${path}`, areaServed: "Worldwide", provider: { "@type": "Organization", name: "KOV Technologies", url: SITE_URL } };
}

export function meta(title: string, description: string, path: string, og: string) {
  const image = `/og/${og}.png`;
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image" as const, title, description, images: [image] },
  };
}
