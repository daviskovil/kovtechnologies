import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LongformPage } from "@/components/longform-page";
import { getLongform } from "@/lib/longform";

const path = "/claude-ai/guide/";
const title = "Claude Implementation Guide for Enterprises";
const description =
  "Plan, build and roll out Claude in your organisation: deployment options, integration, data security, evaluation, cost control and adoption.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: path },
  openGraph: { title, description, url: path, images: [{ url: "/og/claude-ai.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og/claude-ai.png"] },
};

export default function ClaudePage() {
  const doc = getLongform("pages", "claude-implementation");
  if (!doc) notFound();
  return (
    <LongformPage
      path={path}
      crumbs={[{ label: "Home", href: "/" }, { label: "Claude & AI", href: "/claude-ai/" }, { label: "Guide" }]}
      eyebrow="Enterprise AI"
      headline={title}
      subline="From first use case to company-wide rollout: connected to your systems, tested before it is trusted, and governed from day one."
      name={title}
      description={description}
      cards={[
        { icon: "target", title: "The right use case", text: "Start where value is high and answers can be checked." },
        { icon: "webhook", title: "Connected to your systems", text: "Documents and applications, with your permissions." },
        { icon: "shield-check", title: "Governed", text: "Data rules, access control and audit from the start." },
        { icon: "users", title: "Adopted", text: "Training and support so people actually use it." },
      ]}
      doc={doc}
      related={["/services/cloud-apps-ai/ai-automation", "/services/cloud-apps-ai/integration", "/services/security/compliance"]}
    />
  );
}
