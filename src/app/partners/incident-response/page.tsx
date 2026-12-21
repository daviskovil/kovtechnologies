import type { Metadata } from "next";
import { Microscope, RotateCcw, ArrowRight, Check, Lock, FileText, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/section";
import { JsonLd } from "@/components/json-ld";
import { LeadForm } from "@/components/lead-form";
import { SITE_URL } from "@/content/site";

export const metadata: Metadata = {
  title: "Incident Response Subcontractor for Security Firms | KOV Technologies",
  description:
    "Overflow incident response for cybersecurity firms and MSSPs: digital forensics and breach recovery specialists who work under your brand and leave the client with you.",
  alternates: { canonical: "/partners/incident-response/" },
  openGraph: { images: [{ url: "/og/partners-incident-response.png", width: 1200, height: 630 }] },
};

const FAQ = [
  { q: "What time zones and hours do you cover?", a: "We are an India-based team. Availability and overlap with your hours are agreed when we scope an engagement or a retainer." },
  { q: "Can you work under our brand?", a: "Yes. We work behind you, in your name and your report format. The client relationship stays with you." },
  { q: "How do you handle client data?", a: "NDA first. We agree how data is accessed, stored and returned or deleted before anyone touches it." },
  { q: "How are contracts structured?", a: "Either per incident, or as a standby retainer. We agree the terms with you before work starts." },
];

export default function PartnerPage() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <>
      <JsonLd data={ld} />
      <section className="hero-gradient">
        <Container className="py-20 lg:py-28">
          <div className="max-w-3xl">
            <span className="eyebrow mb-5"><span className="h-1.5 w-1.5 rounded-full bg-flame" /> For security firms</span>
            <h1 className="text-4xl font-extrabold leading-tight text-cobalt sm:text-5xl">Overflow incident response for security firms.</h1>
            <p className="mt-6 text-lg leading-relaxed text-slate">Forensics and recovery specialists who join your engagement fast, work under your brand and leave the client relationship with you.</p>
            <a href="#talk" className="mt-8 inline-flex items-center gap-2 rounded-full bg-cta px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-flame/25">Book a 20-minute call <ArrowRight className="h-4 w-4" /></a>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold text-cobalt">The problem</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate">Demand for incident response has surged, and many firms are turning work away because their own people are already stretched. Saying no loses the client. Saying yes without the people risks the work.</p>
          </div>
        </Container>
      </section>

      <section className="border-y border-ink/8 bg-mist py-20">
        <Container>
          <SectionHeading eyebrow="What we do" title="Two things, done well" />
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
            {[
              { icon: Microscope, title: "Digital forensics", items: ["Investigate how the attacker got in and what they touched", "Collect and preserve evidence", "Build the timeline of events", "Write findings in your report format"] },
              { icon: RotateCcw, title: "Breach and ransomware recovery", items: ["Contain the incident and stop it spreading", "Restore systems in priority order", "Rebuild affected systems cleanly", "Harden the environment afterwards"] },
            ].map((c) => (
              <div key={c.title} className="rounded-2xl border border-ink/8 bg-white p-7 shadow-sm">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-flame-50 text-flame"><c.icon className="h-6 w-6" /></span>
                <h3 className="mt-4 text-xl font-bold text-cobalt">{c.title}</h3>
                <ul className="mt-4 space-y-2">{c.items.map((i) => <li key={i} className="flex gap-2 text-sm text-slate"><Check className="mt-0.5 h-4 w-4 shrink-0 text-flame" />{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-dark py-20">
        <Container>
          <SectionHeading eyebrow="How it works" title="Four steps" dark />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {["Call us", "Scope agreed under NDA", "Specialists deployed", "Handover report in your format"].map((t, i) => (
              <li key={t} className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <span className="font-display text-3xl font-extrabold text-flame">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-bold text-white">{t}</h3>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Ways to engage" title="Per incident, or on standby" />
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-ink/8 bg-white p-7 shadow-sm"><h3 className="text-xl font-bold text-cobalt">Per incident</h3><p className="mt-3 text-slate">Overflow help when an engagement lands and your team is full. We scope it, agree terms and deploy.</p></div>
            <div className="rounded-2xl border border-ink/8 bg-white p-7 shadow-sm"><h3 className="text-xl font-bold text-cobalt">Standby retainer</h3><p className="mt-3 text-slate">Guaranteed capacity, so when the next incident arrives you already have people lined up.</p></div>
          </div>
        </Container>
      </section>

      <section className="border-y border-ink/8 bg-mist py-20">
        <Container>
          <SectionHeading eyebrow="Trust" title="Built for firms that put their name on the work" />
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-3">
            {[{ icon: Lock, t: "NDA first", d: "Confidentiality is agreed before any engagement starts." }, { icon: FileText, t: "White-label delivery", d: "Your brand, your report format, your client." }, { icon: Users, t: "Behind you, not in front", d: "We never contact your client." }].map((x) => (
              <div key={x.t} className="rounded-2xl border border-ink/8 bg-white p-6 shadow-sm"><x.icon className="h-6 w-6 text-flame" /><h3 className="mt-3 font-bold text-cobalt">{x.t}</h3><p className="mt-2 text-sm text-slate">{x.d}</p></div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionHeading eyebrow="FAQ" title="Questions firms ask" />
            <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
              {FAQ.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4"><span className="font-semibold text-cobalt">{f.q}</span><span className="text-lg text-cobalt transition group-open:rotate-45">+</span></summary>
                  <p className="mt-4 text-slate">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section id="talk" className="scroll-mt-24 section-dark py-20">
        <Container>
          <div className="mx-auto max-w-2xl">
            <h2 className="text-center text-3xl font-bold text-white">Book a 20-minute call</h2>
            <p className="mt-3 text-center text-cobalt-100">Tell us a little about your firm and we will set up a call.</p>
            <div className="mt-8 rounded-3xl bg-white p-8"><LeadForm variant="partner" /></div>
          </div>
        </Container>
      </section>
    </>
  );
}
