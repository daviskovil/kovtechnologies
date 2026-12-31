import { JsonLd } from "@/components/json-ld";
import { Banner, Cards, Explain, Faqs, Flow, PageHero, Section, meta, serviceLd } from "@/components/visuals";
import { HOME_FAQS } from "@/content/pillars";

const title = "AI Back Office: KOV Desk for Finance and Operations";
const description = "KOV Desk: AI-assisted managed Order-to-Cash, Procure-to-Pay and reconciliation, with specialists reviewing every exception.";
export const metadata = meta(title, description, "/ai-back-office/", "ai-back-office");

export default function Page() {
  return (
    <>
      <JsonLd data={serviceLd(title, description, "/ai-back-office/")} />
      <PageHero eyebrow="AI Back Office · KOV Desk" title="Less keying. Fewer backlogs. Cleaner books." sub="A managed retainer where AI handles routine work and specialists handle exceptions."
        tags={["Order-to-Cash", "Procure-to-Pay", "Reconciliation"]} />

      <Explain title="What KOV Desk is" paras={[
        "KOV Desk is a managed service for the repetitive work that slows finance and operations: keying orders, matching invoices, chasing payments and reconciling accounts. You get a team and the automation together, not a software licence you have to run yourself.",
        "We start by mapping one process as it really happens, including the workarounds. Then we automate the predictable steps, define which cases must go to a person and agree the measures we will report, such as backlog, turnaround time and exception rate.",
        "Your systems stay the system of record. We work inside your ERP and ticketing tools where we can, with named accounts and only the access each task needs.",
      ]} />

      <Section title="Order-to-Cash" sub="From the order arriving to the money being matched. Errors are caught at capture, before they turn into disputed invoices and late payment.">
        <Flow nodes={[
          { icon: "file-text", title: "Order in", text: "Email, portal, EDI" },
          { icon: "brain", title: "AI capture", text: "Read and validate", accent: true },
          { icon: "receipt", title: "Invoice", text: "Raised in your ERP" },
          { icon: "wallet", title: "Cash applied", text: "Matched and chased" },
        ]} />
      </Section>
      <Section tone="mist" title="Procure-to-Pay" sub="Supplier invoices are matched to the purchase order and receipt. Mismatches and possible duplicates are held for a person, with the difference highlighted.">
        <Flow nodes={[
          { icon: "mail", title: "Supplier invoice", text: "Any format" },
          { icon: "brain", title: "AI 3-way match", text: "PO, receipt, invoice", accent: true },
          { icon: "user-check", title: "Exception review", text: "A person decides" },
          { icon: "check", title: "Ready to pay", text: "You approve payment" },
        ]} />
      </Section>
      <Section title="Controls built in">
        <Cards cols={4} cards={[
          { icon: "key", title: "Least privilege", text: "Each person and automation gets only the access that task needs, reviewed regularly." },
          { icon: "user-check", title: "Human review", text: "Anything unclear or above an agreed limit waits for a specialist and never posts itself." },
          { icon: "scroll", title: "Audit trail", text: "Every step records who or what did it, when, and on which document." },
          { icon: "lock", title: "Your approval", text: "Releasing money stays with your authorised people. We prepare; you approve." },
        ]} />
      </Section>
      <Section tone="mist" title="Common questions">
        <div className="max-w-3xl"><Faqs faqs={[
          HOME_FAQS[3],
          ["Do we have to change our ERP?", "No. The aim is to work with the systems you already run. Where a system has no good interface we say so during scoping."],
          ["What happens in the first month?", "We map the process, agree exception rules and measures, then run alongside your team on a limited set of transactions before taking on more."],
          ["Can we start with one process?", "Yes, and we recommend it. Pick the one with the most manual effort or the worst backlog."],
        ]} /></div>
      </Section>
      <Banner />
    </>
  );
}
