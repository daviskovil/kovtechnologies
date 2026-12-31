import { CaseGrid, type CaseCard } from "@/components/case-grid";
import { Banner, PageHero, Section, meta } from "@/components/visuals";
import { SAP_CASE } from "@/content/site";

export const metadata = meta("Case Studies", "KOV client work and example engagements across SAP, engineering, AI and security.", "/case-studies/", "case-studies");

const CASES: CaseCard[] = [
  { category: "SAP & Enterprise", real: true, title: SAP_CASE.title, text: SAP_CASE.summary, flow: ["5–6 specialists", "ABAP & Fiori", "Built from the ground up", "5+ years"] },
  { category: "Engineering & Cloud", real: false, title: "Moving a product platform to the cloud", text: "A pod migrates services in waves, with rollback at each step.", flow: ["Assess", "Automate", "Migrate", "Tune cost"] },
  { category: "AI & Automation", real: false, title: "Invoice handling with Claude", text: "Invoices are read and matched; people review the exceptions.", flow: ["Capture", "Match", "Review", "Post"] },
  { category: "Security & Ops", real: false, title: "Recovering from account takeover", text: "Contain access, trace what was reached, then close the way in.", flow: ["Contain", "Trace", "Reset", "Harden"] },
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
