import Link from "next/link";
import Image from "next/image";
import { ADDRESS_LINES, BOOKING_URL, EMAIL } from "@/content/site";

const COLS = [
  { heading: "Core Pillars", links: [
    ["Claude & AI", "/claude-ai/"], ["AI Back Office (KOV Desk)", "/ai-back-office/"],
    ["Engineering Pods", "/engineering-pods/product-engineering/"], ["Security & IR", "/security-ir/"],
    ["Fractional Leadership", "/fractional-leadership/"],
  ] },
  { heading: "Enterprise & GCC Add-Ons", links: [
    ["Hardware & Leasing", "/services/hardware-software/"], ["IT Infrastructure & Networking", "/services/infrastructure/"],
    ["Managed Service Desk", "/services/managed-services/service-desk/"], ["IT Talent & Staffing", "/services/people/"],
    ["All Services", "/services/"],
  ] },
  { heading: "Company & Proof", links: [
    ["Case Studies", "/case-studies/"], ["About", "/about/"], ["Insights", "/insights/"], ["FAQs", "/faqs/"], ["Book a Call", BOOKING_URL], ["Contact", "/contact/#note"],
  ] },
];

export function SiteFooter() {
  return (
    <footer className="bg-[#0a0d2b] text-cobalt-100">
      <div className="mx-auto w-full max-w-7xl px-5 pb-8 pt-16 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="rounded-lg bg-white p-1"><Image src="/logo-mark.png" alt="KOV Technologies" width={34} height={34} /></span>
              <span className="leading-none">
                <span className="block font-display text-lg font-extrabold text-white">KOV</span>
                <span className="block text-[0.55rem] font-bold uppercase tracking-[0.22em] text-flame">Technologies</span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm text-cobalt-100/80">Claude AI, engineering pods and security, delivered from India.</p>
            <a href={`mailto:${EMAIL}`} className="mt-4 block text-sm font-semibold text-white hover:text-flame">{EMAIL}</a>
            <address className="mt-3 text-sm not-italic leading-relaxed text-cobalt-100/65">{ADDRESS_LINES.join(", ")}</address>
          </div>
          {COLS.map((c) => (
            <div key={c.heading}>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-flame">{c.heading}</h2>
              <ul className="mt-4 space-y-2.5">
                {c.links.map(([label, href]) => <li key={label}><Link href={href} className="text-sm text-cobalt-100/80 hover:text-white">{label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-cobalt-100/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} KOV Technologies, a brand of KOV Enterprises LLP. All rights reserved.</p>
          <p className="flex gap-5"><Link href="/privacy-policy/" className="hover:text-white">Privacy Policy</Link><Link href="/terms/" className="hover:text-white">Terms &amp; Conditions</Link></p>
        </div>
      </div>
    </footer>
  );
}
