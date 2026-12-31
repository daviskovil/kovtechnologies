import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { CtaBand } from "@/components/cta-band";
import { BlogIndex } from "@/components/blog-index";
import { POSTS_BY_DATE } from "@/content/blog";
import visuals from "@/content/blog-visuals.json";

export const metadata: Metadata = {
  title: "Insights",
  description: "Practical guides on SAP, cloud, data, AI, security and IT staffing from the KOV Technologies team.",
  alternates: { canonical: "/insights/" },
};

const topics = visuals as Record<string, { topic: string }>;

export default function BlogPage() {
  const posts = POSTS_BY_DATE.map((p) => ({ slug: p.slug, title: p.title, excerpt: p.excerpt, readMins: p.readMins, topic: topics[p.slug]?.topic ?? "General" }));
  return (
    <>
      <section className="border-b border-ink/10 bg-mist">
        <Container className="flex flex-col gap-3 py-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-4xl font-extrabold text-cobalt">Insights</h1>
            <p className="mt-2 text-slate">Practical guides on SAP, cloud, data, AI, security and IT staffing.</p>
          </div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-slate sm:mt-2">
            <Link href="/" className="hover:text-cobalt">Home</Link><ChevronRight className="h-3.5 w-3.5" /><span className="text-cobalt">Insights</span>
          </nav>
        </Container>
      </section>
      <section className="py-12">
        <Container><BlogIndex posts={posts} /></Container>
      </section>
      <CtaBand />
    </>
  );
}
