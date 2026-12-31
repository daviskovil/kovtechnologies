import type { CardData } from "@/components/visuals";

export type Pod = {
  slug: string; title: string; h1: string; sub: string; tags: string[]; visual: "governance" | "bot"; description: string;
  cards: CardData[]; steps: [string, string][]; links: [string, string][];
};

const onboarding: [string, string][] = [["Scope", "Backlog, roles and overlap hours."], ["Staff", "You meet the lead and engineers."], ["Transition", "Shadow, assist, then own."], ["Govern", "Weekly delivery and SLA review."]];

export const POD_PAGES: Pod[] = [
  { slug: "product-engineering", title: "Product & Full-Stack Pods", h1: "Ship your roadmap without the hiring queue.", sub: "A dedicated product engineering pod with one accountable lead.", tags: ["Web & mobile", "APIs", "QA automation", "UX build"], visual: "governance",
    description: "Dedicated product and full-stack engineering pods from India, with a pod lead, QA and clear governance.", steps: onboarding,
    cards: [
      { icon: "code", title: "Full-stack delivery", text: "Features from design to production." },
      { icon: "bug", title: "Quality built in", text: "Tests and review on every change." },
      { icon: "webhook", title: "Integration", text: "APIs that connect your systems." },
    ],
    links: [["Dedicated teams guide", "/services/people/dedicated-teams/"], ["Staff augmentation", "/services/people/staff-augmentation/"], ["Custom development", "/services/cloud-apps-ai/custom-development/"]] },
  { slug: "cloud-data", title: "Cloud, DevOps & Data Pods", h1: "Releases that are boring. Data you trust.", sub: "Engineers for cloud platforms, pipelines and analytics.", tags: ["AWS", "Azure", "Google Cloud", "DevOps", "Data engineering"], visual: "governance",
    description: "Cloud, DevOps and data engineering pods: migration, pipelines, platform operations and analytics.", steps: onboarding,
    cards: [
      { icon: "cloud", title: "Cloud platforms", text: "Migrate, run and control cost." },
      { icon: "refresh", title: "DevOps", text: "Automated builds, releases and rollback." },
      { icon: "bar-chart", title: "Data", text: "Pipelines, warehouses and dashboards." },
    ],
    links: [["Cloud migration", "/services/cloud-apps-ai/cloud/"], ["Data & analytics", "/services/cloud-apps-ai/data-analytics/"], ["Infrastructure", "/services/infrastructure/"]] },
  { slug: "sap-enterprise", title: "SAP & Enterprise Apps Pods", h1: "SAP people who stay and learn your landscape.", sub: "ABAP, Fiori and functional specialists, plus other enterprise platforms.", tags: ["SAP S/4HANA", "ABAP", "Fiori", "Salesforce", "ServiceNow", "Workday", "Oracle"], visual: "governance",
    description: "SAP and enterprise application pods: ABAP, Fiori, S/4HANA, support and integration, backed by a 5+ year SAP team engagement.", steps: onboarding,
    cards: [
      { icon: "database", title: "Build", text: "ABAP, Fiori, interfaces and reports." },
      { icon: "boxes", title: "Transform", text: "S/4HANA migration and rollout." },
      { icon: "life-buoy", title: "Run", text: "Support and steady enhancement." },
    ],
    links: [["Enterprise applications", "/services/cloud-apps-ai/enterprise-apps/"], ["SAP case study", "/case-studies/"], ["Integration", "/services/cloud-apps-ai/integration/"]] },
  { slug: "gcc-setup", title: "India GCC Setup", h1: "Stand up your India centre without guesswork.", sub: "Build-Operate-Transfer: we start it, run it with you, then hand it over.", tags: ["Build", "Operate", "Transfer", "Office IT"], visual: "bot",
    description: "India Global Capability Centre setup with a Build-Operate-Transfer model: hiring, IT setup, governance and transfer.",
    steps: [["Plan", "Charter, roles, location and budget."], ["Build", "Hire the lead and first pod; set up IT."], ["Operate", "Shared governance and SLAs."], ["Transfer", "Move team and process on agreed terms."]],
    cards: [
      { icon: "users", title: "Talent", text: "Hiring the lead and first pods." },
      { icon: "building", title: "Office IT", text: "Network, devices, security from day one." },
      { icon: "scale", title: "Governance", text: "Clear decision rights and reporting." },
    ],
    links: [["Office & site IT setup", "/services/infrastructure/office-setup/"], ["Permanent recruitment", "/services/people/permanent-recruitment/"], ["Device as a Service", "/services/managed-services/device-as-a-service/"]] },
];
