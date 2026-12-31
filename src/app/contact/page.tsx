import { Mail, MapPin } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { Container } from "@/components/ui/container";
import { Eyebrow, Stepper, meta } from "@/components/visuals";
import { ADDRESS_LINES, EMAIL } from "@/content/site";

export const metadata = meta("Book a Call", "Book a 15-minute call with KOV Technologies about Claude AI, engineering pods, security or fractional leadership.", "/contact/", "contact");

export default function Page() {
  return (
    <section className="hero-gradient">
      <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <Eyebrow>Book a Call</Eyebrow>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight text-ink sm:text-5xl">15 minutes to map your next move.</h1>
          <p className="mt-4 text-lg text-slate">Send a few lines and we will reply by email to arrange a time.</p>
          <div className="mt-10"><Stepper steps={[["Send", "Tell us the mandate."], ["Reply", "We suggest times."], ["Talk", "15 minutes."], ["Plan", "A clear next step."]]} /></div>
          <ul className="mt-10 space-y-3 text-sm">
            <li className="flex gap-3"><Mail className="h-5 w-5 text-flame" /><a className="font-bold text-cobalt" href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-flame" /><address className="not-italic text-slate">KOV Enterprises LLP, {ADDRESS_LINES.join(", ")}</address></li>
          </ul>
        </div>
        <div className="h-max rounded-2xl border border-ink/10 bg-white p-6 shadow-lg sm:p-8"><LeadForm variant="contact" /></div>
      </Container>
    </section>
  );
}
