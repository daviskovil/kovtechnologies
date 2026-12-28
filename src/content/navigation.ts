import { BUCKETS } from "@/content/site";

export type NavLink = { title: string; href: string };
export type NavColumn = { heading: string; href: string; items: NavLink[] };
export type NavEntry = { label: string; href: string; mega?: NavColumn[] };

export const NAV: NavEntry[] = [
  {
    label: "Services",
    href: "/services/",
    mega: BUCKETS.map((b) => ({
      heading: b.title,
      href: `/services/${b.slug}/`,
      items: b.pages.map((p) => ({ title: p.title, href: `/services/${b.slug}/${p.slug}/` })),
    })),
  },
  { label: "Claude Implementation for Enterprises", href: "/claude-implementation/" },
  { label: "Case Studies", href: "/case-studies/" },
  { label: "Insights", href: "/blog/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];
