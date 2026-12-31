import Image from "next/image";
import { Clock, Globe, Video } from "lucide-react";
import { CalendlyInline } from "@/components/calendly-inline";
import { LeadForm } from "@/components/lead-form";
import { Container } from "@/components/ui/container";
import { meta } from "@/components/visuals";
import { CALENDLY_URL, EMAIL } from "@/content/site";

export const metadata = meta("Book a Call", "Book a 30-minute discovery call with KOV Technologies about Claude AI, engineering pods, security or fractional leadership.", "/contact/", "contact");

const DETAILS = [
  { I: Clock, text: "30 minutes" },
  { I: Video, text: "Online meeting (details in your confirmation)" },
  { I: Globe, text: "Times shown in your own time zone" },
];
const EMBED = `${CALENDLY_URL}?hide_event_type_details=1&primary_color=1e22b4`;

export default function Page() {
  return (
    <>
      <section className="bg-mist py-8 sm:py-12">
        <Container>
          <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-lg lg:grid-cols-[340px_minmax(0,1fr)]">
            <div className="border-b border-ink/10 p-7 sm:p-9 lg:border-b-0 lg:border-r">
              <div className="flex items-center gap-2.5">
                <Image src="/logo-mark.png" alt="KOV Technologies" width={48} height={48} priority />
                <span className="leading-none">
                  <span className="block font-display text-2xl font-extrabold text-cobalt">KOV</span>
                  <span className="block text-[0.6rem] font-bold uppercase tracking-[0.22em] text-flame">Technologies</span>
                </span>
              </div>
              <h1 className="mt-8 text-2xl font-extrabold text-ink">Discovery call</h1>
              <ul className="mt-5 space-y-3">
                {DETAILS.map(({ I, text }) => <li key={text} className="flex gap-3 text-ink/85"><I className="mt-0.5 h-5 w-5 shrink-0 text-flame" />{text}</li>)}
              </ul>
              <p className="mt-6 leading-relaxed text-slate">Tell us a little about your needs when you book, and we will come prepared.</p>
              <div className="mt-7 flex items-center gap-4 border-t border-ink/10 pt-7">
                <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-cobalt font-display font-extrabold text-white">DR</span>
                <p><span className="block font-bold text-ink">Davis Rajan</span><span className="text-sm text-slate">KOV Technologies</span></p>
              </div>
              <p className="mt-7 text-sm text-slate">Prefer to write instead? <a href="#note" className="font-bold text-cobalt underline">Send us a note</a> or email <a href={`mailto:${EMAIL}`} className="font-bold text-cobalt underline">{EMAIL}</a>.</p>
            </div>
            <div>
              <CalendlyInline url={EMBED} className="h-[1050px] w-full md:h-[720px] [&>iframe]:h-full [&>iframe]:w-full" />
              <p className="pb-4 text-center text-xs text-slate">Calendar not showing? <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-cobalt underline">Open it in Calendly</a></p>
            </div>
          </div>
        </Container>
      </section>
      <section id="note" className="scroll-mt-20 py-16">
        <Container className="max-w-3xl">
          <h2 className="text-3xl font-extrabold text-ink">Send us a note</h2>
          <p className="mt-3 text-slate">We will reply by email.</p>
          <div className="mt-8 rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8"><LeadForm variant="contact" /></div>
        </Container>
      </section>
    </>
  );
}
