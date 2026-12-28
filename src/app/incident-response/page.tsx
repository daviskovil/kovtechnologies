import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/icon";
import { JsonLd } from "@/components/json-ld";
import { LeadForm } from "@/components/lead-form";
import { EMAIL, SITE_URL } from "@/content/site";

const title = "Cyber Incident Response: Contain, Investigate, Recover";
const description =
  "Incident response for ransomware, account takeover, cloud and application breaches: contain the attack, investigate how it happened, recover safely and close the way in.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/incident-response/" },
  openGraph: { title, description, url: "/incident-response/", images: [{ url: "/og/incident-response.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og/incident-response.png"] },
};

const PHASES = [
  { n: "01", t: "Contain and preserve", d: "Stop the spread while keeping the evidence. We agree who decides, then snapshot, collect logs and cut off access in a controlled order." },
  { n: "02", t: "Investigate", d: "Work out how the attacker got in, where they went and what they touched, and mark clearly what is proven and what is still unknown." },
  { n: "03", t: "Recover and close the door", d: "Rebuild in priority order, reset what was exposed, fix the weakness that was used and check that the fix holds." },
];

const DO = ["Call in help and name one person to make decisions", "Keep affected machines powered on and isolate them from the network", "Save logs before they roll over", "Write down times, actions and who did them", "Use a separate channel for incident discussion", "Tell your insurer and legal adviser early"];
const DONT = ["Wipe, rebuild or shut down affected systems straight away", "Delete suspicious accounts, keys or files", "Discuss the incident over email that may be compromised", "Pay or contact an attacker without advice", "Restore backups before knowing how they got in", "Announce a cause you cannot yet prove"];

const INCIDENTS = [
  { i: "lock", t: "Ransomware", d: "Files encrypted or data held for payment" },
  { i: "mail", t: "Business email compromise", d: "Hijacked mailboxes and fraudulent payments" },
  { i: "cloud", t: "Cloud account takeover", d: "Stolen keys, rogue resources, unexpected bills" },
  { i: "bug", t: "Web application breach", d: "Web shells, injected code, abused APIs" },
  { i: "database", t: "Data exposure", d: "Leaked or copied customer and company data" },
  { i: "key", t: "Stolen credentials", d: "Sign-ins that are not your people" },
  { i: "users", t: "Insider activity", d: "Misuse of legitimate access" },
  { i: "webhook", t: "Supplier compromise", d: "An attack arriving through a vendor or integration" },
];

const QUESTIONS = [
  { q: "How did they get in?", d: "The first foothold: a password, a flaw, an exposed service or a person.", i: "search" },
  { q: "What could they reach?", d: "Every system and identity their access opened up, not only what was noticed.", i: "network" },
  { q: "What did they take or change?", d: "Evidence of access, copying, deletion and new backdoors.", i: "file-text" },
  { q: "Are they still there?", d: "Persistence: new accounts, keys, scheduled tasks and hidden tools.", i: "eye" },
  { q: "What stops a repeat?", d: "The specific fixes, in priority order, and proof that they work.", i: "shield-check" },
];

const STEPS = [
  { t: "Triage", d: "Understand what is happening, how urgent it is and who is involved." },
  { t: "Contain", d: "Limit damage with actions you approve." },
  { t: "Investigate", d: "Build the timeline from logs, hosts, identities and code." },
  { t: "Eradicate", d: "Remove the attacker and their ways back in." },
  { t: "Recover", d: "Restore services in the order the business needs." },
  { t: "Harden", d: "Fix root causes, then retest." },
];

const DELIVERABLES = [
  { t: "Attack timeline", d: "What happened, in order, with the evidence behind each step." },
  { t: "Root cause", d: "Why the attack worked, explained in plain language." },
  { t: "Scope of impact", d: "Systems, accounts and data affected, and what remains uncertain." },
  { t: "Exposed credentials list", d: "What needs rotating, without repeating any secret values." },
  { t: "Remediation plan", d: "Prioritised fixes with owners." },
  { t: "Management summary", d: "A short report for leaders, insurers and auditors." },
];

const RULES = [
  { t: "Written authorisation first", d: "No access until someone with authority approves it in writing." },
  { t: "Read-only where possible", d: "We start by looking, not changing." },
  { t: "You approve containment", d: "Changes to your environment are agreed and recorded." },
  { t: "Evidence handled carefully", d: "Collected files are logged so their integrity can be shown." },
  { t: "Confidential by default", d: "Work is covered by a non-disclosure agreement." },
  { t: "Decisions stay yours", d: "We support your counsel and insurer. We do not give legal advice." },
];

const CLOCKS = [
  ["India: CERT-In directions", "Specified cyber incidents reported within 6 hours of noticing them"],
  ["EU and UK: GDPR", "Personal data breaches notified to the regulator within 72 hours, where required"],
  ["US listed companies: SEC", "Material incidents disclosed within 4 business days of deciding they are material"],
  ["Contracts and insurers", "Often set their own, shorter notice periods"],
];

const READINESS = [
  { i: "clipboard", t: "Response plan", d: "Who does what, who decides and who to call." },
  { i: "users", t: "Tabletop exercise", d: "Rehearse a realistic scenario with your leaders." },
  { i: "scroll", t: "Logging check", d: "Make sure the evidence you would need is being kept." },
  { i: "key", t: "Access review", d: "Remove stale accounts and excess privilege." },
  { i: "database-backup", t: "Restore test", d: "Prove that backups actually come back." },
  { i: "bug", t: "Penetration test", d: "Find the way in before someone else does." },
];

const FAQ = [
  { q: "We think we have been attacked. What should we do first?", a: "Name one person to coordinate, isolate affected systems from the network without powering them off, preserve logs and contact us. Do not delete accounts or files." },
  { q: "Should we switch the servers off?", a: "Usually not straight away. Powering off can destroy evidence held in memory. Isolating from the network is normally the better first step." },
  { q: "What access do you need?", a: "We agree this with you in writing. Where possible we begin with read-only access to logs, cloud accounts and affected systems." },
  { q: "Will you change anything in our environment?", a: "Only with your approval. Each change is recorded with who approved it." },
  { q: "Can you help with ransomware?", a: "Yes, with containment, investigation, recovery and hardening. Whether to pay is a decision for you with your legal and insurance advisers." },
  { q: "What if our logs are incomplete?", a: "We work with what exists, say plainly where there are gaps and recommend what to keep from now on." },
  { q: "Do you work with our lawyers and insurer?", a: "Yes. Check your policy early, because some insurers require you to use approved providers or notify them first." },
  { q: "Where is your team?", a: "We are an India-based team serving clients worldwide. Availability is confirmed when you contact us." },
  { q: "Can you help before anything happens?", a: "Yes. Readiness reviews, response plans, exercises, logging and backup checks reduce the damage when something does happen." },
  { q: "What should we not send in the first message?", a: "Do not send passwords, keys, personal data or copies of malicious files. Describe what you see and we will arrange a safe way to share the rest." },
];

const card = "rounded-2xl border border-white/10 bg-white/[0.04] p-6";
const eyebrow = "text-xs font-bold uppercase tracking-[0.18em] text-flame";

function Head({ k, t, d }: { k: string; t: string; d?: string }) {
  return (
    <div className="max-w-2xl">
      <p className={eyebrow}>{k}</p>
      <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">{t}</h2>
      {d && <p className="mt-4 text-lg leading-relaxed text-cobalt-100/80">{d}</p>}
    </div>
  );
}

function AttackPath() {
  const nodes = [
    { x: 70, y: 70, t: "Phished login" }, { x: 250, y: 130, t: "Cloud account" }, { x: 120, y: 250, t: "Server" },
    { x: 330, y: 280, t: "Database" }, { x: 370, y: 70, t: "Email" },
  ];
  return (
    <svg viewBox="0 0 440 360" className="w-full" role="img" aria-label="An attack path from a phished login through a cloud account to a server, database and email, with containment at the cloud account">
      <g stroke="#ff5a00" strokeWidth="2.5" fill="none" className="kov-flow"><path d="M70 70 L250 130 L120 250 L330 280" /></g>
      <path d="M250 130 L370 70" stroke="#7b7ef8" strokeWidth="2" strokeDasharray="4 6" fill="none" />
      <circle cx="250" cy="130" r="46" fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeDasharray="3 5" />
      {nodes.map((n) => (
        <g key={n.t}>
          <circle cx={n.x} cy={n.y} r="24" fill="#171a8f" stroke="#7b7ef8" strokeWidth="2" />
          <circle cx={n.x} cy={n.y} r="7" fill="#ff5a00" />
          <text x={n.x} y={n.y + 46} textAnchor="middle" fill="#dfe2ff" fontSize="14" fontWeight="600">{n.t}</text>
        </g>
      ))}
      <text x="250" y="68" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">CONTAIN HERE</text>
    </svg>
  );
}

export default function IncidentResponsePage() {
  const ld = [
    { "@context": "https://schema.org", "@type": "Service", name: "Cyber Incident Response", description, url: `${SITE_URL}/incident-response/`, areaServed: "Worldwide", provider: { "@type": "Organization", name: "KOV Technologies", url: SITE_URL } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  return (
    <div className="bg-[#0a0d2b] text-cobalt-100">
      <JsonLd data={ld} />

      <section className="bg-dots">
        <Container className="grid items-center gap-12 py-20 lg:grid-cols-[1.15fr_1fr] lg:py-28">
          <div>
            <p className={eyebrow}>Cyber incident response · Cloud, applications and devices</p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] text-white sm:text-6xl">Stop the attack. Know how it happened.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cobalt-100/85">For companies without a large security team. We help you contain the damage, investigate what was reached, recover safely and close the way in.</p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a href="#report" className="inline-flex items-center gap-2 rounded-full bg-cta px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-flame/30">We may be compromised <ArrowRight className="h-4 w-4" /></a>
              <a href="#readiness" className="text-sm font-semibold text-white underline underline-offset-4">Prepare before it happens</a>
            </div>
          </div>
          <div className={card}><AttackPath /></div>
        </Container>
      </section>

      <section className="border-y border-white/10">
        <Container className="grid gap-px py-12 md:grid-cols-3">
          {PHASES.map((p) => (
            <div key={p.n} className={card}>
              <p className="font-display text-sm font-bold text-flame">{p.n}</p>
              <h2 className="mt-2 text-xl font-bold text-white">{p.t}</h2>
              <p className="mt-3 text-sm leading-relaxed text-cobalt-100/75">{p.d}</p>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <Head k="The first hour" t="What you do now matters" d="Well-meant actions often destroy the evidence you will need." />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[{ t: "Do", list: DO, I: Check, c: "text-emerald-400" }, { t: "Do not", list: DONT, I: X, c: "text-rose-400" }].map((col) => (
              <div key={col.t} className={card}>
                <h3 className={`text-lg font-bold ${col.c}`}>{col.t}</h3>
                <ul className="mt-4 space-y-3">{col.list.map((l) => <li key={l} className="flex gap-3 text-sm leading-relaxed"><col.I className={`mt-0.5 h-4 w-4 shrink-0 ${col.c}`} />{l}</li>)}</ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-white/10 py-20">
        <Container>
          <Head k="What we respond to" t="Common incidents" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INCIDENTS.map((x) => (
              <div key={x.t} className={card}>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-flame/15 text-flame"><Icon name={x.i} className="h-5 w-5" /></span>
                <h3 className="mt-4 font-bold text-white">{x.t}</h3>
                <p className="mt-2 text-sm text-cobalt-100/70">{x.d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-white/10 py-20">
        <Container>
          <Head k="The investigation" t="Five questions we set out to answer" d="Knowing what happened is not enough. You need to know why it worked." />
          <ol className="mt-12 grid gap-4 md:grid-cols-5">
            {QUESTIONS.map((x, i) => (
              <li key={x.q} className={card}>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cobalt text-white"><Icon name={x.i} className="h-5 w-5" /></span>
                <p className="mt-4 text-xs font-bold text-flame">QUESTION {i + 1}</p>
                <h3 className="mt-1 font-bold text-white">{x.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cobalt-100/70">{x.d}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-white/10 py-20">
        <Container>
          <Head k="How it runs" t="Six stages, one evidence record" d="New findings can send us back a step. Every conclusion is tied to evidence." />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {STEPS.map((s, i) => (
              <li key={s.t} className="relative border-t-2 border-flame pt-6">
                <span className="absolute -top-4 left-0 flex h-8 w-8 items-center justify-center rounded-full bg-flame text-sm font-extrabold text-white">{i + 1}</span>
                <h3 className="font-bold text-white">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cobalt-100/70">{s.d}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-white/10 py-20">
        <Container>
          <Head k="Deliverables" t="What you receive" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DELIVERABLES.map((x, i) => (
              <div key={x.t} className={card}><p className="text-xs font-bold text-flame">{String(i + 1).padStart(2, "0")}</p><h3 className="mt-2 font-bold text-white">{x.t}</h3><p className="mt-2 text-sm text-cobalt-100/70">{x.d}</p></div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-white/10 py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <Head k="Ground rules" t="How we work inside your environment" />
            <ul className="mt-10 space-y-5">
              {RULES.map((r, i) => (
                <li key={r.t} className="flex gap-4"><span className="font-display font-bold text-flame">{String(i + 1).padStart(2, "0")}</span><div><h3 className="font-bold text-white">{r.t}</h3><p className="text-sm text-cobalt-100/70">{r.d}</p></div></li>
              ))}
            </ul>
          </div>
          <div>
            <Head k="Reporting clocks" t="Deadlines may already be running" />
            <dl className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04]">
              {CLOCKS.map(([k, v]) => <div key={k} className="p-5"><dt className="font-bold text-white">{k}</dt><dd className="mt-1 text-sm text-cobalt-100/75">{v}</dd></div>)}
            </dl>
            <p className="mt-4 text-xs text-cobalt-100/60">A general summary, not legal advice. Whether and when a rule applies depends on your facts. Confirm with your counsel.</p>
          </div>
        </Container>
      </section>

      <section id="readiness" className="scroll-mt-20 border-t border-white/10 py-20">
        <Container>
          <Head k="Before it happens" t="Get ready while things are calm" d="The best time to decide who calls whom is not during an attack." />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {READINESS.map((x) => (
              <div key={x.t} className={`${card} flex gap-4`}>
                <Icon name={x.i} className="h-6 w-6 shrink-0 text-flame" />
                <div><h3 className="font-bold text-white">{x.t}</h3><p className="mt-1 text-sm text-cobalt-100/70">{x.d}</p></div>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-cobalt-100/75">
            Are you a security firm that needs extra capacity under your own brand?{" "}
            <Link href="/partners/incident-response/" className="font-bold text-flame underline">See our partner programme.</Link>
          </p>
        </Container>
      </section>

      <section className="border-t border-white/10 py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <p className={eyebrow}>FAQ</p>
            <h2 className="mt-3 text-3xl font-extrabold text-white">Questions teams ask before they call</h2>
            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {FAQ.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4"><span className="font-semibold text-white">{f.q}</span><span className="text-xl text-flame transition group-open:rotate-45">+</span></summary>
                  <p className="mt-3 text-sm leading-relaxed text-cobalt-100/75">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section id="report" className="scroll-mt-20 section-dark py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className={eyebrow}>Report an incident</p>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">Tell us what you are seeing</h2>
            <p className="mt-5 text-lg text-cobalt-100">A few lines is enough: what happened, when you noticed and which systems are involved.</p>
            <p className="mt-6 rounded-xl border border-flame/40 bg-flame/10 p-4 text-sm text-white">Do not send passwords, keys, personal data or suspicious files. If your email may be compromised, write from a different account.</p>
            <p className="mt-6 text-cobalt-100">Email us directly: <a href={`mailto:${EMAIL}?subject=URGENT%3A%20Security%20incident`} className="font-bold text-white underline">{EMAIL}</a></p>
          </div>
          <div className="rounded-3xl bg-white p-8 text-ink"><LeadForm variant="incident" /></div>
        </Container>
      </section>
    </div>
  );
}
