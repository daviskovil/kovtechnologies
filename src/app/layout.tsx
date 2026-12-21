import type { Metadata } from "next";
import { Sora, Manrope } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kovtechnologies.com"),
  title: {
    default: "KOV Technologies | Everything IT. One accountable partner.",
    template: "%s | KOV Technologies",
  },
  description:
    "Everything IT. One accountable partner. Hardware, software, security and the people to run it, for clients worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sora.variable} ${manrope.variable}`}>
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
