import type { CardData } from "@/components/visuals";

export type Pod = {
  slug: string; title: string; h1: string; sub: string; tags: string[]; visual: "governance" | "bot"; description: string;
  about: string[]; faqs: [string, string][]; cards: CardData[]; steps: [string, string][]; links: [string, string][];
};

const onboarding: [string, string][] = [["Scope", "We agree the backlog, the roles needed, the overlap hours and how success is measured."], ["Staff", "You meet the lead and engineers, and can say no to anyone before they start."], ["Transition", "The pod shadows your team, then assists, then takes ownership of agreed areas."], ["Govern", "A weekly delivery review and a monthly look at service levels, risks and team shape."]];

export const POD_PAGES: Pod[] = [
  { slug: "product-engineering", about: ["Hiring a product team takes months, and a single contractor leaves when the invoice ends. A pod sits between the two: a small, stable team with a lead who owns planning and quality, working from your backlog and in your repositories.", "Your product owner sets priorities. The pod breaks work into increments, reviews each other's code, automates tests and demonstrates working software at the end of every cycle. Documentation is part of the work, so knowledge does not leave with one person."], faqs: [["How small can a pod be?", "Typically a lead and two engineers. A testing role can be shared at that size and added as the work grows."], ["Do you work in our tools?", "Yes. Your repositories, tracker and chat, with your review and release rules."]], title: "Product & Full-Stack Pods", h1: "Ship your roadmap without the hiring queue.", sub: "A dedicated product engineering pod with one accountable lead.", tags: ["Web & mobile", "APIs", "QA automation", "UX build"], visual: "governance",
    description: "Dedicated product and full-stack engineering pods from India, with a pod lead, QA and clear governance.", steps: onboarding,
    cards: [
      { icon: "code", title: "Full-stack delivery", text: "Features taken from design through build, review and release, on web, mobile and the services behind them." },
      { icon: "bug", title: "Quality built in", text: "Automated tests, peer review and a definition of done that includes quality, not only a working demo." },
      { icon: "webhook", title: "Integration", text: "Clean APIs and integrations so your product, ERP, CRM and payment tools share the same facts." },
    ],
    links: [["Dedicated teams guide", "/services/people/dedicated-teams/"], ["Staff augmentation", "/services/people/staff-augmentation/"], ["Custom development", "/services/cloud-apps-ai/custom-development/"]] },
  { slug: "cloud-data", about: ["Cloud bills rise, releases need a weekend and two reports give two different numbers. These are usually engineering habits rather than tool problems, and they improve when someone owns them.", "This pod covers both sides: platform work such as migration, infrastructure as code, pipelines, monitoring and cost control, and data work such as ingestion, modelling and dashboards. Changes are scripted, reviewed and reversible."], faqs: [["Which clouds do you cover?", "AWS, Microsoft Azure and Google Cloud. We confirm the specific services and skills you need during scoping."], ["Can you reduce our cloud spend?", "We can review usage and recommend changes. We do not promise a saving before seeing your bill and architecture."]], title: "Cloud, DevOps & Data Pods", h1: "Releases that are boring. Data you trust.", sub: "Engineers for cloud platforms, pipelines and analytics.", tags: ["AWS", "Azure", "Google Cloud", "DevOps", "Data engineering"], visual: "governance",
    description: "Cloud, DevOps and data engineering pods: migration, pipelines, platform operations and analytics.", steps: onboarding,
    cards: [
      { icon: "cloud", title: "Cloud platforms", text: "Move workloads in planned waves, run them with monitoring and backups, and keep an eye on what they cost." },
      { icon: "refresh", title: "DevOps", text: "Automated builds, tests and deployments, infrastructure as code and a rollback that has been tried." },
      { icon: "bar-chart", title: "Data", text: "Reliable pipelines, a clear data model and dashboards with definitions everyone agrees on." },
    ],
    links: [["Cloud migration", "/services/cloud-apps-ai/cloud/"], ["Data & analytics", "/services/cloud-apps-ai/data-analytics/"], ["Infrastructure", "/services/infrastructure/"]] },
  { slug: "sap-enterprise", about: ["Enterprise systems reward people who stay. Custom code, integrations and month-end habits take time to learn, and every handover costs you that knowledge again.", "This is the area with our longest record: a team of 5–6 SAP specialists, including ABAP and Fiori developers, with one client for more than five years. Pods can also cover support and enhancement on Salesforce, ServiceNow, Workday and Oracle, with skills confirmed for each role."], faqs: [["Do you provide functional as well as technical people?", "We staff to the need. Tell us the modules and we confirm who is available before you commit."], ["Can you take over support from another supplier?", "Yes, with a planned transition: documentation, shadowing and a date when responsibility moves."]], title: "SAP & Enterprise Apps Pods", h1: "SAP people who stay and learn your landscape.", sub: "ABAP, Fiori and functional specialists, plus other enterprise platforms.", tags: ["SAP S/4HANA", "ABAP", "Fiori", "Salesforce", "ServiceNow", "Workday", "Oracle"], visual: "governance",
    description: "SAP and enterprise application pods: ABAP, Fiori, S/4HANA, support and integration, backed by a 5+ year SAP team engagement.", steps: onboarding,
    cards: [
      { icon: "database", title: "Build", text: "ABAP development, Fiori apps, interfaces, forms and reports built to your standards." },
      { icon: "boxes", title: "Transform", text: "Readiness assessment, custom code review, testing and rollout support for S/4HANA." },
      { icon: "life-buoy", title: "Run", text: "Incident handling, small changes and release support with agreed response times." },
    ],
    links: [["Enterprise applications", "/services/cloud-apps-ai/enterprise-apps/"], ["SAP case study", "/case-studies/"], ["Integration", "/services/cloud-apps-ai/integration/"]] },
  { slug: "gcc-setup", about: ["A Global Capability Centre gives you your own team in India, with your culture and your priorities. The risk is in the first year: hiring the first leader, getting laptops and access working, and deciding who makes which decision.", "Under Build-Operate-Transfer we recruit and set up the first pod, run it with you while processes settle, then transfer it on terms agreed at the start. Legal entity, tax and employment advice come from your advisers or specialists we work alongside."], faqs: [["When does the transfer happen?", "At a point agreed up front, usually tied to team size, maturity and your readiness rather than only a date."], ["Do you set up the office IT?", "Yes: network, devices, identity, security and support can be part of the setup."]], title: "India GCC Setup", h1: "Stand up your India centre without guesswork.", sub: "Build-Operate-Transfer: we start it, run it with you, then hand it over.", tags: ["Build", "Operate", "Transfer", "Office IT"], visual: "bot",
    description: "India Global Capability Centre setup with a Build-Operate-Transfer model: hiring, IT setup, governance and transfer.",
    steps: [["Plan", "Agree the charter, roles, location, budget and what success looks like."], ["Build", "Hire the lead and first pod, and set up devices, access and security."], ["Operate", "Run the team with shared governance while processes and people settle."], ["Transfer", "Move the team, documentation and processes to you on the agreed terms."]],
    cards: [
      { icon: "users", title: "Talent", text: "We help define roles, source and screen candidates, and hire a leader you have approved." },
      { icon: "building", title: "Office IT", text: "Connectivity, laptops, identity, access and security ready before the first joiner." },
      { icon: "scale", title: "Governance", text: "Who decides what, how progress is reported and how issues are escalated to your headquarters." },
    ],
    links: [["Office & site IT setup", "/services/infrastructure/office-setup/"], ["Permanent recruitment", "/services/people/permanent-recruitment/"], ["Device as a Service", "/services/managed-services/device-as-a-service/"]] },
];
