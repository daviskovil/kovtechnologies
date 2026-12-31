import { JsonLd } from "@/components/json-ld";
import { Banner, Cards, Explain, Faqs, PageHero, Section, Tags, meta, serviceLd } from "@/components/visuals";

const title = "Fractional Delivery Leadership";
const description = "Fractional VP of delivery: rescue stalled vendors, reset SLAs and turn around delivery with a 30-60-90 day plan.";
export const metadata = meta(title, description, "/fractional-leadership/", "fractional-leadership");

const PHASES = [
  { d: "Days 0–30", t: "Diagnose", c: "#c4c8ff", tags: ["Delivery audit", "Vendor review", "Risk list"], out: "A clear, honest picture", text: "Read contracts and plans, interview the team and vendors, and look at the actual work. End with a short list of causes and risks." },
  { d: "Days 31–60", t: "Reset", c: "#565aec", tags: ["SLA reset", "Ownership map", "Cadence"], out: "Agreed rules of the game", text: "Agree service levels, owners and escalation. Renegotiate scope with vendors and drop work that no longer matters." },
  { d: "Days 61–90", t: "Stabilise", c: "#ff5a00", tags: ["Release rhythm", "Metrics", "Hand-over"], out: "A team that runs it", text: "Hold a steady release and review rhythm, report a few honest measures and coach whoever takes over." },
];

export default function Page() {
  return (
    <>
      <JsonLd data={serviceLd(title, description, "/fractional-leadership/")} />
      <PageHero eyebrow="Fractional Leadership" title="Executive control of delivery, without the full-time cost." sub="For stalled programmes, struggling vendors and teams that need a reset." tags={["Fractional VP", "Vendor Rescue", "SLA Reset"]} />
      <Explain title="A senior delivery leader, for the days you need one" paras={[
        "Some problems do not justify a permanent executive, but they cannot wait either. A programme has slipped twice, a vendor's reports look fine while users complain, or a delivery head has left and the team is drifting.",
        "A fractional leader takes clear responsibility for a fixed share of the week. They sit in your reviews, speak to the engineers as well as the account managers, and give you a direct view of what is true, what is at risk and what to change.",
        "The goal is to leave. By the end, ownership, measures and meeting rhythm should be working without the extra person.",
      ]} />

      <Section title="30-60-90 day turnaround" sub="An indicative roadmap, adjusted to your situation.">
        <svg aria-hidden="true" viewBox="0 0 1000 44" preserveAspectRatio="none" className="hidden h-11 w-full lg:block">
          <path d="M30 22H970" stroke="#c4c8ff" strokeWidth="4" /><path d="M30 22H970" stroke="#ff5a00" strokeWidth="4" strokeDasharray="10 12" className="kov-flow" />
          {[167, 500, 833].map((x, i) => <circle key={x} cx={x} cy="22" r="12" fill={PHASES[i].c} stroke="#fff" strokeWidth="4" />)}
        </svg>
        <ol className="mt-4 grid gap-5 lg:grid-cols-3">
          {PHASES.map((p) => (
            <li key={p.t} className="rounded-2xl border border-ink/10 border-t-4 bg-white p-6 shadow-sm" style={{ borderTopColor: p.c }}>
              <p className="text-xs font-bold uppercase tracking-wider text-flame">{p.d}</p>
              <h3 className="mt-2 text-2xl font-extrabold text-ink">{p.t}</h3>
              <div className="mt-4"><Tags tags={p.tags} /></div>
              <p className="mt-4 text-sm text-slate">{p.text}</p>
              <p className="mt-4 text-sm font-semibold text-cobalt">→ {p.out}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="mist" title="When to call">
        <Cards cols={4} cards={[
          { icon: "clock", title: "Dates keep slipping", text: "Milestones move every month and nobody can give a reason you believe." },
          { icon: "handshake", title: "Vendor not delivering", text: "The contract says one thing, the output says another, and meetings go in circles." },
          { icon: "users", title: "Leader gap", text: "A delivery head has left and you need cover while you recruit properly." },
          { icon: "target", title: "Post-deal plan", text: "A new owner needs a fast, independent view of technology delivery and a plan." },
        ]} />
      </Section>
      <Section title="Common questions">
        <div className="max-w-3xl"><Faqs faqs={[
          ["How much time does a fractional leader give?", "We agree a number of days per week or month during scoping, and adjust it as the situation improves."],
          ["Will they replace our current vendor?", "Not by default. The first aim is to make the current arrangement work. If it cannot, we tell you why and help plan a change."],
          ["Who do they report to?", "Your sponsor, usually a CEO, CTO, COO or operating partner, with a short written update on an agreed cycle."],
        ]} /></div>
      </Section>
      <Banner />
    </>
  );
}
