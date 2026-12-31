import people from "./buckets/people.json";
import hardwareSoftware from "./buckets/hardware-software.json";
import infrastructure from "./buckets/infrastructure.json";
import managedServices from "./buckets/managed-services.json";
import security from "./buckets/security.json";
import cloudAppsAi from "./buckets/cloud-apps-ai.json";

export const SITE_URL = "https://kovtechnologies.com";
export const EMAIL = "info@kovtechnologies.com";
/** Where website enquiries are delivered. */
export const LEAD_EMAIL = "davis@kovtechnologies.com";
/** Where "Book a Call" buttons go: the page that embeds the calendar. */
export const BOOKING_URL = "/contact/";
export const CALENDLY_URL = "https://calendly.com/davis-fea/kov_technologies";
export const ADDRESS_LINES = ["A 19, Deepmala Complex, Kokane Chowk", "Pimple Saudagar, Pune 411027", "India"];

export type Faq = { q: string; a: string };
export type Block = { icon: string; title: string; text: string };
export type Step = { title: string; text: string };
export type ModuleList = { id: string; title: string; intro: string; items: { title: string; text: string }[] };
export type ServicePage = {
  slug: string; title: string; icon: string; line: string;
  seoTitle: string; metaDescription: string; headline: string; subline: string;
  problem: string; gets: Block[]; scope: { title: string; tags: string[] };
  steps?: Step[]; proof?: "sap"; modules?: ModuleList; related: string[]; faqs: Faq[];
};
export type Bucket = {
  slug: string; title: string; icon: string; short: string; intro: string;
  seoTitle: string; metaDescription: string; defaultSteps: Step[]; pages: ServicePage[];
  groups?: { title: string; pages: string[] }[]; model?: Step[];
  advisory?: { title: string; text: string };
};

export const BUCKETS = [people, hardwareSoftware, infrastructure, managedServices, security, cloudAppsAi] as unknown as Bucket[];

export const getBucket = (slug: string) => BUCKETS.find((b) => b.slug === slug);
export const getPage = (bucket: string, page: string) => getBucket(bucket)?.pages.find((p) => p.slug === page);

/** Resolve an internal service href to a display title. */
export function titleForHref(href: string): string {
  const parts = href.split("/").filter(Boolean);
  if (parts[0] === "partners") return "MSP Partner Programme";
  const b = getBucket(parts[1]);
  if (!b) return href;
  if (!parts[2]) return b.title;
  return b.pages.find((p) => p.slug === parts[2])?.title ?? href;
}

export const SAP_CASE = {
  slug: "sap-team-infrastructure",
  title: "A dedicated SAP team for a large infrastructure company",
  summary:
    "For more than five years, KOV has provided a team of 5–6 SAP resources, including SAP ABAP and SAP Fiori specialists, to a large infrastructure company. The team helped build the client's SAP landscape from the ground up.",
  challenge: "The client needed to build out its SAP landscape and keep skilled SAP people in place over a long period.",
  approach: "KOV supplied and managed a stable team of 5–6 SAP specialists, including ABAP and Fiori developers.",
  results: "The team has stayed with the client for over five years and helped build the landscape from the ground up.",
};

export const BLOG_CATEGORIES = [
  { slug: "people", title: "People", bucket: "people" },
  { slug: "security", title: "Security", bucket: "security" },
  { slug: "cloud-apps-ai", title: "Cloud, Apps & AI", bucket: "cloud-apps-ai" },
];
export function categoryFor(post: { slug: string; category: string }) {
  if (post.category === "IT Staffing") return BLOG_CATEGORIES[0];
  if (/grc|cyber|secur/.test(post.slug)) return BLOG_CATEGORIES[1];
  return BLOG_CATEGORIES[2];
}
