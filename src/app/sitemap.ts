import type { MetadataRoute } from "next";
import { POSTS } from "@/content/blog";
import { BUCKETS, BLOG_CATEGORIES, SITE_URL } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const mk = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly", lastModified: Date = now) => ({
    url: `${SITE_URL}${path}`, lastModified, changeFrequency, priority,
  });
  return [
    mk("/", 1, "weekly"),
    ...["/about/", "/contact/", "/faq/", "/case-studies/", "/blog/", "/services/", "/claude-implementation/", "/incident-response/", "/partners/incident-response/", "/privacy-policy/", "/terms/"].map((p) => mk(p, 0.8)),
    ...BUCKETS.flatMap((b) => [mk(`/services/${b.slug}/`, 0.9), ...b.pages.map((p) => mk(`/services/${b.slug}/${p.slug}/`, 0.8))]),
    ...BLOG_CATEGORIES.map((c) => mk(`/category/${c.slug}/`, 0.4)),
    ...POSTS.map((p) => mk(`/${p.slug}/`, 0.6, "yearly", new Date(p.date))),
  ];
}
