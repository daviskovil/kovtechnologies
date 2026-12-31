import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { Banner, Cards, Explain, Faqs, Flow, PageHero, Section, Stepper, meta, serviceLd } from "@/components/visuals";

const title = "Claude AI Implementation for Enterprises";
const description = "Enterprise Claude AI agents and workflow automation: readiness audit, secure architecture, RAG and agents, governance and rollout.";
export const metadata = meta(title, description, "/claude-ai/", "claude-ai");

export default function Page() {
  return (
    <>
      <JsonLd data={serviceLd(title, description, "/claude-ai/")} />
      <PageHero eyebrow="Claude & AI" title="Claude AI that does real work, safely." sub="Agents and workflows connected to your data, tested before they are trusted."
        tags={["Readiness Audit", "RAG & Agents", "AI Governance"]} secondary={{ label: "Read the full guide", href: "/claude-ai/guide/" }} />

      <Explain title="From interesting demo to working system" paras={[
        "Claude is good at reading, reasoning over and writing the material most businesses run on: contracts, tickets, emails, policies and code. A demo shows that in an afternoon. Production is harder, because the answers must be right often enough, the data must stay where it belongs and someone must own the result.",
        "That is the part we do. We choose use cases by value and risk, connect Claude to the sources it needs with the same permissions your people have, and agree what a good answer looks like before building. Each workflow is tested against real examples, and tested again whenever a prompt, model or data source changes.",
        "Agents that take actions get tighter limits than assistants that only answer. Approvals, logs and a way to switch a workflow off are designed in from the start.",
      ]} />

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
          { icon: "search", title: "Knowledge answers", text: "Staff ask in plain language and get answers from your policies and product documents, with the source shown so it can be checked." },
          { icon: "file-text", title: "Document work", text: "Pull fields from contracts and forms, compare versions, flag missing clauses and summarise long files for a reviewer." },
          { icon: "headset", title: "Service triage", text: "Classify incoming requests, gather the relevant history and draft a reply that a person approves before it is sent." },
          { icon: "code", title: "Engineering", text: "A second reviewer on pull requests, help writing tests and plain explanations of old code nobody wants to touch." },
        ]} />
      </Section>

      <Section title="From audit to adoption">
        <Stepper steps={[["Audit", "Score use cases, data and risk."], ["Prototype", "One workflow on real examples."], ["Evaluate", "Measure quality against a set bar."], ["Roll out", "Sign-on, monitoring, training."]]} />
        <p className="mt-10 text-sm text-slate">KOV is independent and does not claim partnership with Anthropic. <Link href="/claude-ai/guide/" className="font-bold text-cobalt underline">Deployment options, models and data handling →</Link></p>
      </Section>
      <Section title="Questions about Claude projects">
        <div className="max-w-3xl"><Faqs faqs={[
          ["Where do we start?", "With a short list of tasks that take real time, happen often and can be checked. The readiness audit scores them and recommends one to prototype."],
          ["How do you know the answers are good enough?", "We build a test set from your own examples, agree the pass mark with you and measure every change against it."],
          ["Can Claude run inside our existing cloud?", "Claude is offered through Anthropic and through major cloud platforms. Which option suits you depends on your contracts, data location rules and the features you need; the guide compares them."],
          ["What does our team need to provide?", "A sponsor who can make decisions, a few people who do the work today, access to sample data and someone from security to review the design."],
        ]} /></div>
      </Section>
      <Banner />
    </>
  );
}
