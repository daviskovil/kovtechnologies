import { Check, X } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { LeadForm } from "@/components/lead-form";
import { Container } from "@/components/ui/container";
import { Banner, Cards, Explain, Faqs, Flow, PageHero, Section, meta, serviceLd } from "@/components/visuals";
import { FAQ_GROUPS } from "@/content/pillars";

const title = "Security & Incident Response";
const description = "Managed security monitoring and incident response for enterprises, plus a white-label incident response bench for MSPs and security firms.";
export const metadata = meta(title, description, "/security-ir/", "security-ir");

export default function Page() {
  return (
    <>
      <JsonLd data={serviceLd(title, description, "/security-ir/")} />
      <PageHero eyebrow="Security & IR" title="Stop the attack. Know how it happened." sub="Monitoring before an incident, hands-on response during one."
        tags={["24/7 MDR", "Forensics", "Recovery", "MSP Partner Bench"]} secondary={{ label: "We may be compromised", href: "#report" }} />

      <Explain title="Prepared before, hands-on during" paras={[
        "Most damage from an attack comes from the time between the first sign and the first useful action. Alerts sit unread, nobody is sure who can take a system offline and evidence is wiped in the rush to restore.",
        "We help on both sides of that moment. Before it, we monitor, test your defences and agree who decides what. During it, we confirm what is happening, contain it with your approval, work out how the attacker got in and what they reached, and rebuild so the same route is closed.",
        "Afterwards you get a written account in plain language: the timeline, the affected systems and data, what was done and what to fix next. It supports your board, insurer and any notification your legal advisers decide is needed.",
      ]} />

      <Section title="Direct enterprise security" sub="Escalation path when an alert fires.">
        <Flow nodes={[
          { icon: "bell", title: "Alert or report", text: "Tool, user or third party" },
          { icon: "search", title: "Triage", text: "Real? How serious?" },
          { icon: "lock", title: "Contain", text: "With your approval", accent: true },
          { icon: "microscope", title: "Investigate", text: "Entry, reach, impact" },
          { icon: "shield-check", title: "Recover & harden", text: "Rebuild and retest" },
        ]} />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {[{ t: "First hour: do", I: Check, c: "text-emerald-600", l: ["Isolate affected machines, keep them on", "Save logs", "Name one decision maker", "Use a separate channel"] },
            { t: "First hour: do not", I: X, c: "text-rose-600", l: ["Wipe or rebuild", "Delete accounts or files", "Restore before you know the way in", "Contact the attacker without advice"] }].map((col) => (
            <div key={col.t} className="rounded-2xl border border-ink/10 p-6">
              <h3 className={`font-bold ${col.c}`}>{col.t}</h3>
              <ul className="mt-3 space-y-2">{col.l.map((x) => <li key={x} className="flex gap-2 text-sm text-slate"><col.I className={`mt-0.5 h-4 w-4 shrink-0 ${col.c}`} />{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="mist" title="Before and after">
        <Cards cols={4} cards={[
          { icon: "radar", title: "Managed monitoring", text: "Watching logs, endpoints and accounts, sorting real alerts from noise and acting on them.", href: "/services/security/managed-soc/" },
          { icon: "bug", title: "Penetration testing", text: "Authorised testing of applications and networks, with fixes ranked by real risk.", href: "/services/security/penetration-testing/" },
          { icon: "clipboard-check", title: "Compliance readiness", text: "Gap review, policies and evidence to prepare for ISO 27001, SOC 2, DPDP or GDPR.", href: "/services/security/compliance/" },
          { icon: "rotate", title: "Breach recovery", text: "Clean rebuild, credential reset, restored data and hardening after an incident.", href: "/services/security/breach-recovery/" },
        ]} />
      </Section>

      <Section id="msp" tone="dark" title="MSP Partner Programme" sub="For MSPs and security firms whose team is already full when a client is hit. We work behind you, under NDA and in your report format, and do not approach your client.">
        <Flow dark nodes={[
          { icon: "siren", title: "You call us", text: "Capacity needed" },
          { icon: "file-text", title: "Scope under NDA", text: "Terms agreed first" },
          { icon: "users", title: "Specialists join", text: "Under your name", accent: true },
          { icon: "clipboard", title: "Report in your format", text: "Clean handover" },
        ]} />
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            {[["Per incident", "Overflow help when your team is full."], ["Standby retainer", "Capacity reserved before you need it."]].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-white/15 p-6"><h3 className="font-bold text-white">{t}</h3><p className="mt-1 text-sm text-cobalt-100/75">{d}</p></div>
            ))}
          </div>
          <div className="rounded-2xl bg-white p-6 sm:p-8"><LeadForm variant="partner" /></div>
        </div>
      </Section>

      <section id="report" className="scroll-mt-20 py-16">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold text-ink">Report an incident</h2>
            <p className="mt-4 text-lg text-slate">Say what happened, when you noticed and which systems are involved.</p>
            <p className="mt-5 rounded-xl border border-flame/40 bg-flame-50 p-4 text-sm text-ink">Do not send passwords, keys, personal data or suspicious files. If your email may be compromised, write from another account.</p>
            <div className="mt-6"><Faqs faqs={FAQ_GROUPS[3].faqs.slice(0, 3)} /></div>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8"><LeadForm variant="incident" /></div>
        </Container>
      </section>
      <Banner />
    </>
  );
}
