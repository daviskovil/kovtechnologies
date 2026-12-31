import { CaseGrid, type CaseCard } from "@/components/case-grid";
import { Banner, PageHero, Section, meta } from "@/components/visuals";
import { SAP_CASE } from "@/content/site";

export const metadata = meta("Case Studies", "KOV client work and example engagements across SAP, engineering, AI and security.", "/case-studies/", "case-studies");

const CASES: CaseCard[] = [
  { category: "SAP & Enterprise", real: true, title: SAP_CASE.title, text: SAP_CASE.summary, details: [["Challenge", SAP_CASE.challenge], ["Approach", SAP_CASE.approach], ["Outcome", SAP_CASE.results]], flow: ["5–6 specialists", "ABAP & Fiori", "Built from the ground up", "5+ years"] },
  { category: "Engineering & Cloud", real: false, title: "Moving a product platform to the cloud", text: "A pod migrates services in waves, with rollback at each step.", details: [["Situation", "A growing product runs on ageing servers, releases are manual and costs are hard to explain."], ["Approach", "Map dependencies, script the infrastructure, move the lowest-risk services first and keep a tested way back."], ["What good looks like", "Repeatable releases, clear cost by service and no single person holding the knowledge."]], flow: ["Assess", "Automate", "Migrate", "Tune cost"] },
  { category: "AI & Automation", real: false, title: "Invoice handling with Claude", text: "Invoices are read and matched; people review the exceptions.", details: [["Situation", "Supplier invoices arrive as PDFs and emails and are typed into the ERP by hand."], ["Approach", "Claude extracts the fields and proposes a match; rules decide what a specialist must check before posting."], ["What good looks like", "Less retyping, a visible exception queue and an audit trail for every invoice."]], flow: ["Capture", "Match", "Review", "Post"] },
  { category: "Security & Ops", real: false, title: "Recovering from account takeover", text: "Contain access, trace what was reached, then close the way in.", details: [["Situation", "A staff mailbox is used to send fraudulent payment requests."], ["Approach", "Revoke sessions, review sign-ins and mail rules, trace affected contacts and preserve logs."], ["What good looks like", "Access closed, a written timeline and stronger sign-in and payment checks."]], flow: ["Contain", "Trace", "Reset", "Harden"] },
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Proof" title="Work that lasts." sub="Client names stay private. Real work and illustrations are clearly labelled." />
      <Section title="Case studies"><CaseGrid cases={CASES} /></Section>
      <Banner />
    </>
  );
}
