import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { CtaBand } from "@/components/cta-band";
import { POSTS_BY_DATE } from "@/content/blog";
import { BLOG_CATEGORIES, categoryFor } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => BLOG_CATEGORIES.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = BLOG_CATEGORIES.find((x) => x.slug === slug);
  if (!c) return {};
  return { title: `${c.title} Insights | KOV Technologies`, description: `Articles on ${c.title.toLowerCase()} from KOV Technologies.`, alternates: { canonical: `/category/${c.slug}/` } };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = BLOG_CATEGORIES.find((x) => x.slug === slug);
  if (!c) notFound();
  const posts = POSTS_BY_DATE.filter((p) => categoryFor(p).slug === c.slug);
  return (
    <>
      <section className="hero-gradient">
        <Container className="py-20">
          <nav className="mb-6 text-sm text-slate"><Link href="/blog/" className="hover:text-cobalt">Insights</Link><span className="mx-2 text-ink/30">/</span><span className="text-cobalt">{c.title}</span></nav>
          <h1 className="text-4xl font-extrabold text-cobalt sm:text-5xl">{c.title}</h1>
        </Container>
      </section>
      <section className="py-16">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <Link key={p.slug} href={`/${p.slug}/`} className="rounded-2xl border border-ink/8 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <h2 className="font-bold leading-snug text-cobalt">{p.title}</h2>
                <p className="mt-3 text-sm text-slate">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
