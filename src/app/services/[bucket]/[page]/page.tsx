import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageView } from "@/components/service-page";
import { BUCKETS, getBucket, getPage } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => BUCKETS.flatMap((b) => b.pages.map((p) => ({ bucket: b.slug, page: p.slug })));

export async function generateMetadata({ params }: { params: Promise<{ bucket: string; page: string }> }): Promise<Metadata> {
  const { bucket, page } = await params;
  const s = getPage(bucket, page);
  if (!s) return {};
  const path = `/services/${bucket}/${page}/`;
  const og = `/og/${bucket}_${page}.png`;
  return {
    title: s.seoTitle, description: s.metaDescription, alternates: { canonical: path },
    openGraph: { title: s.seoTitle, description: s.metaDescription, url: path, images: [{ url: og, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: s.seoTitle, description: s.metaDescription, images: [og] },
  };
}

export default async function Page({ params }: { params: Promise<{ bucket: string; page: string }> }) {
  const { bucket, page } = await params;
  const b = getBucket(bucket);
  const s = getPage(bucket, page);
  if (!b || !s) notFound();
  return <ServicePageView bucket={b} page={s} />;
}
