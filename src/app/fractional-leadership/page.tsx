import { JsonLd } from "@/components/json-ld";
import { Banner, Cards, PageHero, Section, Tags, meta, serviceLd } from "@/components/visuals";

const title = "Fractional Delivery Leadership";
const description = "Fractional VP of delivery: rescue stalled vendors, reset SLAs and turn around delivery with a 30-60-90 day plan.";
export const metadata = meta(title, description, "/fractional-leadership/", "fractional-leadership");

const PHASES = [
  { d: "Days 0–30", t: "Diagnose", c: "#c4c8ff", tags: ["Delivery audit", "Vendor review", "Risk list"], out: "A clear, honest picture" },
  { d: "Days 31–60", t: "Reset", c: "#565aec", tags: ["SLA reset", "Ownership map", "Cadence"], out: "Agreed rules of the game" },
  { d: "Days 61–90", t: "Stabilise", c: "#ff5a00", tags: ["Release rhythm", "Metrics", "Hand-over"], out: "A team that runs it" },
];

export default function Page() {
  return (
    <>
      <JsonLd data={serviceLd(title, description, "/fractional-leadership/")} />
      <PageHero eyebrow="Fractional Leadership" title="Executive control of delivery, without the full-time cost." sub="For stalled programmes, struggling vendors and teams that need a reset." tags={["Fractional VP", "Vendor Rescue", "SLA Reset"]} />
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
              <p className="mt-4 text-sm font-semibold text-cobalt">→ {p.out}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="mist" title="When to call">
        <Cards cols={4} cards={[
          { icon: "clock", title: "Dates keep slipping", text: "Nobody can say why." },
          { icon: "handshake", title: "Vendor not delivering", text: "Contract and reality differ." },
          { icon: "users", title: "Leader gap", text: "A VP or head has left." },
          { icon: "target", title: "Post-deal plan", text: "Operating partners need control." },
        ]} />
      </Section>
      <Banner />
    </>
  );
}
