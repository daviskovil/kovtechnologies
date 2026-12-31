"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export type CaseCard = { category: string; real: boolean; title: string; text: string; details: [string, string][]; flow: string[] };
const FILTERS = ["All", "SAP & Enterprise", "Engineering & Cloud", "AI & Automation", "Security & Ops"];

export function CaseGrid({ cases }: { cases: CaseCard[] }) {
  const [filter, setFilter] = useState("All");
  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter case studies">
        {FILTERS.map((f) => <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
          className={cn("rounded-full border px-4 py-2 text-sm font-semibold", filter === f ? "border-cobalt bg-cobalt text-white" : "border-ink/15 bg-white text-ink hover:border-cobalt")}>{f}</button>)}
      </div>
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {cases.map((c) => (
          <article key={c.title} className={cn("rounded-2xl border bg-white p-7 shadow-sm", c.real ? "border-2 border-cobalt" : "border-ink/10", filter === "All" || filter === c.category ? "block" : "hidden")}>
            <div className="flex flex-wrap gap-2 text-xs font-bold">
              <span className={cn("rounded-full px-3 py-1", c.real ? "bg-flame text-white" : "bg-mist text-slate")}>{c.real ? "Client case study" : "Example engagement · illustrative, not a client"}</span>
              <span className="rounded-full bg-mist px-3 py-1 text-cobalt">{c.category}</span>
            </div>
            <h2 className="mt-4 text-xl font-bold text-ink">{c.title}</h2>
            <p className="mt-2 text-sm text-slate">{c.text}</p>
            <dl className="mt-4 space-y-3">{c.details.map(([k, v]) => <div key={k}><dt className="text-xs font-bold uppercase tracking-wider text-flame">{k}</dt><dd className="mt-1 text-sm text-slate">{v}</dd></div>)}</dl>
            <ol className="mt-5 flex flex-wrap items-center gap-2">
              {c.flow.map((s, i) => <li key={s} className="flex items-center gap-2"><span className="rounded-lg border border-cobalt/20 px-3 py-1.5 text-xs font-semibold text-cobalt">{s}</span>{i < c.flow.length - 1 && <span aria-hidden="true" className="text-flame">→</span>}</li>)}
            </ol>
          </article>
        ))}
      </div>
    </>
  );
}
