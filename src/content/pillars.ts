import type { CardData } from "@/components/visuals";

export const PILLARS: CardData[] = [
  { icon: "brain", title: "Claude & AI", text: "Custom enterprise AI agents and workflow automation.", tags: ["Readiness Audit", "RAG & Agents", "AI Governance"], href: "/claude-ai/" },
  { icon: "workflow", title: "AI Back Office: KOV Desk", text: "AI-assisted managed finance and operations retainers.", tags: ["Order-to-Cash", "Procure-to-Pay", "Reconciliation"], href: "/ai-back-office/" },
  { icon: "users", title: "Engineering Pods", text: "Dedicated teams governed to the SLAs you agree with us.", tags: ["Full-Stack", "Cloud & Data", "SAP S/4HANA", "India GCC"], href: "/engineering-pods/product-engineering/" },
  { icon: "shield-check", title: "Security & IR", text: "Managed monitoring and hands-on breach response.", tags: ["24/7 MDR", "Forensics", "MSP Partner Bench"], href: "/security-ir/" },
  { icon: "target", title: "Fractional Leadership", text: "Executive delivery turnaround without a full-time hire.", tags: ["Fractional VP", "Vendor Rescue", "SLA Reset"], href: "/fractional-leadership/" },
];

export const HOME_FAQS: [string, string][] = [
  ["How does timezone overlap work between US/UK teams and Pune?", "The UK working day overlaps the Indian afternoon and evening. For US teams we agree a fixed window, usually in the Indian evening, and hand over in writing so work continues while you sleep."],
  ["Who owns the intellectual property and code created during engagements?", "Ownership is written into the agreement before work starts, and our intention is that you own the code and deliverables produced for you. Third-party and open-source components keep their own licences."],
  ["How quickly can we start a Claude AI audit or an Engineering Pod?", "It depends on access, approvals and the roles you need. We agree a start date after a short scoping call rather than promise one before we know."],
  ["How does KOV Desk protect sensitive financial data in Order-to-Cash workflows?", "We design for least-privilege access, work inside your systems where possible, keep people reviewing exceptions and agree data handling, retention and location in writing before any data is shared."],
  ["Do you offer non-compete and white-label protection for MSP security partners?", "Yes, white-label delivery and non-solicitation terms can be agreed in writing before the first engagement, so your client relationship stays yours."],
  ["Do we have to sign a long-term lock-in contract to get started?", "You can start with a fixed-scope audit or pilot. Term and notice for ongoing work are agreed up front, so you know how to scale down or stop."],
];

export const FAQ_GROUPS: { title: string; faqs: [string, string][] }[] = [
  { title: "Engagement & Pricing", faqs: [
    HOME_FAQS[0], HOME_FAQS[5], HOME_FAQS[2],
    ["How is pricing structured?", "Audits and pilots are scoped as fixed pieces of work. Pods and retainers are usually monthly. We confirm the model and price in writing after scoping."],
    ["Who leads our engagement?", "A named lead is accountable for planning, quality and reporting, and agrees the roadmap with your sponsor."],
  ] },
  { title: "AI & Back-Office Security", faqs: [
    HOME_FAQS[3],
    ["Will our data be used to train AI models?", "Anthropic states that commercial inputs and outputs are not used for training by default, with exceptions such as feedback you choose to send. We confirm the terms for your setup before using real data."],
    ["Are you an Anthropic partner?", "We do not claim to be. KOV is an independent company that implements Claude. Claude and Anthropic are trademarks of Anthropic."],
    ["Do people still check the AI's work?", "Yes. Exceptions and higher-risk actions go to a specialist for review, and what may run without review is agreed with you."],
  ] },
  { title: "Engineering & GCCs", faqs: [
    HOME_FAQS[1],
    ["What is in an Engineering Pod?", "A lead plus the engineers and testers the work needs. The shape follows your backlog, and can change with notice."],
    ["What does Build-Operate-Transfer mean?", "We set up and run your India team, share governance as it matures and then transfer the team and processes to you on agreed terms."],
    ["Can you work with our existing engineers?", "Yes. Pods work to your tools, review rules and release process alongside your staff."],
  ] },
  { title: "MSP Partnerships", faqs: [
    HOME_FAQS[4],
    ["Can you work under our brand?", "Yes. We deliver behind you, in your name and report format."],
    ["How do we engage you?", "Per incident for overflow, or a standby retainer for reserved capacity. Terms are agreed before work starts."],
    ["How do you handle client data?", "An NDA comes first, and we agree how data is accessed, stored and returned or deleted."],
  ] },
];
