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
    ...["/claude-ai/", "/ai-back-office/", "/security-ir/", "/fractional-leadership/", "/engineering-pods/product-engineering/", "/engineering-pods/cloud-data/", "/engineering-pods/sap-enterprise/", "/engineering-pods/gcc-setup/"].map((p) => mk(p, 0.9)),
    ...["/claude-ai/guide/", "/about/", "/contact/", "/faqs/", "/case-studies/", "/insights/", "/services/", "/privacy-policy/", "/terms/"].map((p) => mk(p, 0.7)),
    ...BUCKETS.flatMap((b) => [mk(`/services/${b.slug}/`, 0.9), ...b.pages.map((p) => mk(`/services/${b.slug}/${p.slug}/`, 0.8))]),
    ...BLOG_CATEGORIES.map((c) => mk(`/category/${c.slug}/`, 0.4)),
    ...POSTS.map((p) => mk(`/${p.slug}/`, 0.6, "yearly", new Date(p.date))),
  ];
}
