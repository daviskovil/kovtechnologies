import { JsonLd } from "@/components/json-ld";
import { Banner, Cards, Faqs, Flow, PageHero, Section, meta, serviceLd } from "@/components/visuals";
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

      <Section title="Order-to-Cash">
        <Flow nodes={[
          { icon: "file-text", title: "Order in", text: "Email, portal, EDI" },
          { icon: "brain", title: "AI capture", text: "Read and validate", accent: true },
          { icon: "receipt", title: "Invoice", text: "Raised in your ERP" },
          { icon: "wallet", title: "Cash applied", text: "Matched and chased" },
        ]} />
      </Section>
      <Section tone="mist" title="Procure-to-Pay">
        <Flow nodes={[
          { icon: "mail", title: "Supplier invoice", text: "Any format" },
          { icon: "brain", title: "AI 3-way match", text: "PO, receipt, invoice", accent: true },
          { icon: "user-check", title: "Exception review", text: "A person decides" },
          { icon: "check", title: "Ready to pay", text: "You approve payment" },
        ]} />
      </Section>
      <Section title="Controls built in">
        <Cards cols={4} cards={[
          { icon: "key", title: "Least privilege", text: "Only the access each task needs." },
          { icon: "user-check", title: "Human review", text: "Exceptions never post themselves." },
          { icon: "scroll", title: "Audit trail", text: "Who or what did each step." },
          { icon: "lock", title: "Your approval", text: "Payments stay with your team." },
        ]} />
      </Section>
      <Section tone="mist" title="Common question"><div className="max-w-3xl"><Faqs faqs={[HOME_FAQS[3]]} /></div></Section>
      <Banner />
    </>
  );
}
