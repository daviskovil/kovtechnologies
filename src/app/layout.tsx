import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";

const display = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://kovtechnologies.com"),
  title: {
    default: "KOV Technologies | Claude AI, Engineering Pods & Security",
    template: "%s | KOV Technologies",
  },
  description:
    "Claude AI workflows, AI back office, dedicated engineering pods and security for US and UK leaders, delivered from India.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <JsonLd data={{
          "@context": "https://schema.org", "@type": "Organization", name: "KOV Technologies", legalName: "KOV Enterprises LLP",
          url: "https://kovtechnologies.com", logo: "https://kovtechnologies.com/logo-mark.png", email: "info@kovtechnologies.com",
          address: { "@type": "PostalAddress", streetAddress: "A 19, Deepmala Complex, Kokane Chowk, Pimple Saudagar", addressLocality: "Pune", postalCode: "411027", addressCountry: "IN" },
        }} />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
