import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageView } from "@/components/service-page";
import { LongformPage } from "@/components/longform-page";
import { getLongform } from "@/lib/longform";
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
  const doc = getLongform(bucket, page);
  if (!doc) return <ServicePageView bucket={b} page={s} />;
  return (
    <LongformPage
      path={`/services/${bucket}/${page}/`}
      crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: b.title, href: `/services/${b.slug}/` }, { label: s.title }]}
      eyebrow={b.title} headline={s.headline} subline={s.subline} name={s.title} description={s.metaDescription}
      cards={s.gets} doc={doc} related={s.related} proof={s.proof === "sap"}
    />
  );
}
