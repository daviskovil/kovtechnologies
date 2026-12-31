import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { Banner, Cards, Flow, PageHero, Section, Stepper, meta, serviceLd } from "@/components/visuals";

const title = "Claude AI Implementation for Enterprises";
const description = "Enterprise Claude AI agents and workflow automation: readiness audit, secure architecture, RAG and agents, governance and rollout.";
export const metadata = meta(title, description, "/claude-ai/", "claude-ai");

export default function Page() {
  return (
    <>
      <JsonLd data={serviceLd(title, description, "/claude-ai/")} />
      <PageHero eyebrow="Claude & AI" title="Claude AI that does real work, safely." sub="Agents and workflows connected to your data, tested before they are trusted."
        tags={["Readiness Audit", "RAG & Agents", "AI Governance"]} secondary={{ label: "Read the full guide", href: "/claude-ai/guide/" }} />

      <Section title="How it fits together" sub="Your data passes through guardrails before an agent touches it.">
        <Flow nodes={[
          { icon: "database", title: "Enterprise data", text: "Documents, ERP, tickets" },
          { icon: "shield-check", title: "Security guardrails", text: "Access, filtering, logging" },
          { icon: "brain", title: "Claude agents", text: "Reason and act in limits", accent: true },
          { icon: "boxes", title: "Business tools", text: "Actions with approvals" },
        ]} />
      </Section>

      <Section tone="mist" title="Where it pays off first">
        <Cards cols={4} cards={[
          { icon: "search", title: "Knowledge answers", text: "Policy and product answers with sources." },
          { icon: "file-text", title: "Document work", text: "Extract, compare and summarise." },
          { icon: "headset", title: "Service triage", text: "Sort and draft replies to tickets." },
          { icon: "code", title: "Engineering", text: "Code review, tests and legacy explanation." },
        ]} />
      </Section>

      <Section title="From audit to adoption">
        <Stepper steps={[["Audit", "Score use cases, data and risk."], ["Prototype", "One workflow on real examples."], ["Evaluate", "Measure quality against a set bar."], ["Roll out", "Sign-on, monitoring, training."]]} />
        <p className="mt-10 text-sm text-slate">KOV is independent and does not claim partnership with Anthropic. <Link href="/claude-ai/guide/" className="font-bold text-cobalt underline">Deployment options, models and data handling →</Link></p>
      </Section>
      <Banner />
    </>
  );
}
