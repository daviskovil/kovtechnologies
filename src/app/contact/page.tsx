import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { LeadForm } from "@/components/lead-form";
import { ADDRESS_LINES, EMAIL } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact KOV Technologies",
  description: "Talk to KOV Technologies about people, hardware and software, infrastructure, managed services, security, or cloud, apps and AI.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <section className="hero-gradient">
        <Container className="py-20 lg:py-24">
          <div className="max-w-3xl">
            <span className="eyebrow mb-5"><span className="h-1.5 w-1.5 rounded-full bg-flame" /> Contact</span>
            <h1 className="text-4xl font-extrabold leading-tight text-cobalt sm:text-5xl">Let&apos;s talk about what you need.</h1>
            <p className="mt-6 text-lg leading-relaxed text-slate">Tell us what you are trying to do and the right person will get back to you.</p>
          </div>
        </Container>
      </section>
      <section className="py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <h2 className="text-2xl font-bold text-cobalt">Get in touch</h2>
              <ul className="mt-8 space-y-6">
                <li className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cobalt-50 text-cobalt"><Mail className="h-5 w-5" /></span>
                  <div><p className="text-xs font-bold uppercase tracking-wide text-slate">Email</p><a href={`mailto:${EMAIL}`} className="text-lg font-semibold text-cobalt hover:text-flame">{EMAIL}</a></div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cobalt-50 text-cobalt"><MapPin className="h-5 w-5" /></span>
                  <div><p className="text-xs font-bold uppercase tracking-wide text-slate">Headquarters</p><address className="text-lg not-italic font-semibold text-cobalt">KOV Enterprises LLP{ADDRESS_LINES.map((l) => <span key={l} className="block">{l}</span>)}</address></div>
                </li>
              </ul>
            </div>
            <div className="rounded-3xl border border-ink/8 bg-white p-8 shadow-sm sm:p-10"><LeadForm variant="contact" /></div>
          </div>
        </Container>
      </section>
    </>
  );
}
