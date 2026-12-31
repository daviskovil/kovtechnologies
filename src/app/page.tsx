import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/icon";
import { Banner, Cards, Explain, Eyebrow, Faqs, Flow, Section, Stepper, btn, btnAlt } from "@/components/visuals";
import { FollowTheSun, OperatingModel } from "@/components/schematics";
import { BOOKING_URL, SAP_CASE } from "@/content/site";
import { HOME_FAQS, PILLARS } from "@/content/pillars";

const METRICS = [
  ["5+ Years", "Dedicated SAP team with one client"],
  ["US & UK", "Overlap hours agreed with your leadership"],
  ["1 Lead", "Named owner for roadmap and SLAs"],
  ["5 Pillars", "AI, back office, pods, security, leadership"],
];

const WHO: [string, string, string, string][] = [
  ["code", "CTOs & VP Engineering", "Scale product, cloud and SAP pods without hiring delays.", "/engineering-pods/product-engineering/"],
  ["receipt", "CFOs & COOs", "Automate Order-to-Cash and billing operations with KOV Desk.", "/ai-back-office/"],
  ["shield", "MSP & Security Owners", "Add quiet, white-label incident response capacity.", "/security-ir/#msp"],
  ["target", "Founders & PE Operating Partners", "Deploy fractional delivery leadership to fix stalled vendors.", "/fractional-leadership/"],
];

export default function HomePage() {
  return (
    <>
      <section className="hero-gradient">
        <Container className="grid items-center gap-12 py-16 lg:grid-cols-[1fr_1.05fr] lg:py-20">
          <div>
            <Eyebrow>Built for US &amp; UK leaders · Remote delivery</Eyebrow>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] text-ink sm:text-5xl lg:text-[3.4rem]">
              Enterprise <span className="text-cobalt">Claude AI</span>, Engineering Pods &amp; <span className="underline decoration-flame decoration-4 underline-offset-8">Security</span>.
            </h1>
            <p className="mt-6 text-lg text-slate">Production AI workflows, an AI-assisted back office and dedicated engineering pods, with one accountable lead.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={BOOKING_URL} className={btn}>Book a Call <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/case-studies/" className={btnAlt}>Case Studies</Link>
            </div>
          </div>
          <div className="rounded-3xl bg-mist p-4 sm:p-6"><OperatingModel /></div>
        </Container>
      </section>

      <section className="section-dark">
        <Container className="grid grid-cols-2 gap-8 py-10 lg:grid-cols-4">
          {METRICS.map(([v, l]) => (
            <div key={v} className="border-l-4 border-flame pl-4">
              <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">{v}</p>
              <p className="mt-1 text-sm text-cobalt-100">{l}</p>
            </div>
          ))}
        </Container>
      </section>

      <Explain title="One partner for the work behind your roadmap" paras={[
        "Most leaders do not have a strategy problem. They have a capacity problem: an AI pilot that never reaches production, a finance team buried in manual entry, open engineering roles, and security alerts nobody has time to chase. Each usually ends up with a different supplier and a different contract.",
        "KOV brings those together. We design and run Claude AI workflows, operate parts of your back office, staff dedicated engineering pods and cover security monitoring and incident response. A named lead agrees the priorities with you, reports against measures you have signed off and raises risks early.",
        "You can start small. A readiness audit, one workflow or a two-person pod is enough to see how we work before you commit to more.",
      ]} />

      <Section title="Five ways we move your roadmap" sub="Pick one, or combine them under a single lead."><Cards cards={PILLARS} /></Section>

      <Section tone="mist" title="How KOV Desk and AI workflows cut manual work" sub="Invoices, orders and requests arrive in many shapes. AI reads and sorts the routine ones; anything unclear, unusual or high in value goes to a specialist, with the reason shown. Your team approves what matters and stops retyping the rest.">
        <Flow nodes={[
          { icon: "mail", title: "Your ERP, inbox or tickets", text: "Invoices, orders, requests" },
          { icon: "brain", title: "Claude AI triage", text: "Extracts, matches, routes", accent: true },
          { icon: "user-check", title: "Specialist review", text: "Exceptions and approvals" },
          { icon: "check", title: "Clean books & handoff", text: "Ready for your US/UK day" },
        ]} />
      </Section>

      <Section title="24-hour continuous progress" sub="You review and decide while our team builds, reconciles and monitors. Work is handed over in writing, so you start your day knowing what moved, what is blocked and what needs your approval."><FollowTheSun /></Section>

      <Section tone="mist" title="Who we help">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHO.map(([i, role, d, href]) => (
            <Link key={role} href={href} className="group rounded-2xl border border-ink/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cobalt text-white"><Icon name={i} className="h-5 w-5" /></span>
              <h3 className="mt-4 font-bold text-ink">{role}</h3>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="my-2 h-5 w-5 text-flame"><path d="M12 3v16m-6-6 6 7 6-7" stroke="currentColor" strokeWidth="2.5" fill="none" /></svg>
              <p className="text-sm text-slate">{d}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="How we work">
        <Stepper steps={[["Diagnose", "Find where time, money and risk leak."], ["Design", "Agree scope, owners and measures."], ["Deploy", "Stand up the pod, workflow or monitoring."], ["Govern", "Review against SLAs and improve."]]} />
      </Section>

      <Section tone="mist" title="Proof">
        <div className="grid gap-5 lg:grid-cols-3">
          <Link href="/case-studies/" className="rounded-2xl border-2 border-cobalt bg-white p-7 lg:col-span-2">
            <span className="text-xs font-bold uppercase tracking-wider text-flame">Client case study · SAP & Enterprise</span>
            <h3 className="mt-3 text-2xl font-extrabold text-ink">{SAP_CASE.title}</h3>
            <div className="mt-5 flex flex-wrap gap-6">
              {[["5+", "years"], ["5–6", "SAP specialists"], ["ABAP · Fiori", "core skills"]].map(([v, l]) => <p key={l}><span className="block font-display text-2xl font-extrabold text-cobalt">{v}</span><span className="text-sm text-slate">{l}</span></p>)}
            </div>
          </Link>
          <Link href="/case-studies/" className="flex flex-col justify-center rounded-2xl border border-ink/10 bg-white p-7">
            <h3 className="text-lg font-bold text-ink">Example engagements</h3>
            <p className="mt-2 text-sm text-slate">How AI, cloud and security mandates typically run.</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-cobalt">View all <ArrowRight className="h-4 w-4" /></span>
          </Link>
        </div>
      </Section>

      <Section title="Questions executives ask">
        <div className="max-w-3xl">
          <Faqs faqs={HOME_FAQS} schema={false} />
          <Link href="/faqs/" className="mt-5 inline-block text-sm font-bold text-cobalt">View all FAQs →</Link>
        </div>
      </Section>

      <Banner />
    </>
  );
}
