"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Search } from "lucide-react";
import { cn } from "@/lib/utils";

export type Card = { slug: string; title: string; excerpt: string; readMins: number; topic: string };
const PER_PAGE = 10;

export function BlogIndex({ posts }: { posts: Card[] }) {
  const [topic, setTopic] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const topics = [...new Set(posts.map((p) => p.topic))]
    .map((name) => ({ name, count: posts.filter((p) => p.topic === name).length }))
    .sort((a, b) => b.count - a.count);
  const q = query.trim().toLowerCase();
  const matches = posts.filter((p) => (!topic || p.topic === topic) && (!q || `${p.title} ${p.excerpt} ${p.topic}`.toLowerCase().includes(q)));
  const pages = Math.max(1, Math.ceil(matches.length / PER_PAGE));
  const visible = new Set(matches.slice((page - 1) * PER_PAGE, page * PER_PAGE).map((p) => p.slug));
  const pick = (t: string | null) => { setTopic(t); setPage(1); };
  const go = (n: number) => { setPage(n); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div>
        <p className="mb-5 text-sm text-slate" aria-live="polite">
          {matches.length ? `Showing ${(page - 1) * PER_PAGE + 1}–${Math.min(page * PER_PAGE, matches.length)} of ${matches.length} articles` : "No articles match your search."}
        </p>
        {/* Every post stays in the HTML (hidden when filtered) so all links are crawlable. */}
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((p) => (
            <Link key={p.slug} href={`/${p.slug}/`} className={cn("group flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg", visible.has(p.slug) ? "flex" : "hidden")}>
              <Image src={`/blog/${p.slug}.png`} alt={`Diagram: ${p.title}`} width={1200} height={675} sizes="(min-width: 768px) 440px, 100vw" className="aspect-video w-full border-b-2 border-flame object-cover" />
              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-flame">{p.topic}</span>
                <h2 className="mt-2 text-lg font-bold leading-snug text-cobalt">{p.title}</h2>
                <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate">{p.excerpt}</p>
                <div className="mt-4 flex items-center justify-between border-t border-ink/10 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate"><Clock className="h-3.5 w-3.5" /> {p.readMins} min read</span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-flame">Read article <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" /></span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        {pages > 1 && (
          <nav aria-label="Pagination" className="mt-10 flex justify-center gap-2">
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button key={n} type="button" onClick={() => go(n)} aria-current={n === page ? "page" : undefined}
                className={cn("h-10 w-10 rounded-lg border text-sm font-semibold", n === page ? "border-cobalt bg-cobalt text-white" : "border-ink/15 bg-white text-cobalt hover:bg-mist")}>{n}</button>
            ))}
          </nav>
        )}
      </div>

      <aside className="order-first space-y-5 lg:order-none">
        <div className="rounded-2xl border border-ink/10 bg-white p-4">
          <label className="relative block">
            <span className="sr-only">Search articles</span>
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate" />
            <input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} placeholder="Search articles..." className="w-full rounded-lg border border-ink/10 bg-mist py-2.5 pl-9 pr-3 text-sm outline-none focus:border-cobalt focus:ring-2 focus:ring-cobalt/15" />
          </label>
        </div>
        <div className="hidden rounded-2xl border border-ink/10 bg-white p-4 lg:block">
          <p className="px-2 text-sm font-bold text-cobalt">Categories</p>
          <ul className="mt-3 space-y-0.5">
            {[{ name: "All Articles", count: posts.length, value: null as string | null }, ...topics.map((t) => ({ ...t, value: t.name as string | null }))].map((t) => (
              <li key={t.name}>
                <button type="button" onClick={() => pick(t.value)} aria-pressed={topic === t.value}
                  className={cn("flex w-full items-center justify-between rounded-lg px-2 py-2 text-left text-sm", topic === t.value ? "bg-flame-50 font-bold text-flame" : "text-slate hover:bg-mist")}>
                  {t.name}<span className="rounded-full bg-mist px-2 text-xs">{t.count}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-ink/10 bg-white p-4">
          <p className="px-2 text-sm font-bold text-cobalt">Topics</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {topics.map((t) => (
              <button key={t.name} type="button" onClick={() => pick(topic === t.name ? null : t.name)} aria-pressed={topic === t.name}
                className={cn("rounded-full border px-3 py-1.5 text-xs", topic === t.name ? "border-cobalt bg-cobalt text-white" : "border-ink/15 text-slate hover:border-cobalt hover:text-cobalt")}>{t.name}</button>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
