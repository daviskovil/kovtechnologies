"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { NAV } from "@/content/navigation";
import { BOOKING_URL } from "@/content/site";
import { cn } from "@/lib/utils";

const cta = "inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-flame px-5 py-2.5 text-sm font-bold text-white transition hover:bg-flame-600";

export function SiteHeader() {
  const pathname = usePathname();
  const [drop, setDrop] = useState(false);
  const [open, setOpen] = useState(false);
  const close = () => { setOpen(false); setDrop(false); };
  const on = (href: string) => pathname.startsWith(href.split("/").slice(0, 2).join("/"));

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" onClick={close} className="flex shrink-0 items-center gap-2.5">
          <Image src="/logo-mark.png" alt="KOV Technologies" width={40} height={40} priority />
          <span className="leading-none">
            <span className="block font-display text-lg font-extrabold tracking-tight text-cobalt">KOV</span>
            <span className="block text-[0.55rem] font-bold uppercase tracking-[0.22em] text-flame">Technologies</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden h-full items-center lg:flex">
          {NAV.map((e) =>
            e.menu ? (
              <div key={e.label} className="relative flex h-full items-center"
                onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}
                onFocus={() => setDrop(true)} onBlur={(ev) => { if (!ev.currentTarget.contains(ev.relatedTarget)) setDrop(false); }}
                onKeyDown={(ev) => { if (ev.key === "Escape") setDrop(false); }}>
                <Link href={e.href} onClick={close} aria-haspopup="true" aria-expanded={drop}
                  className={cn("flex items-center gap-1 whitespace-nowrap px-1.5 text-[0.8rem] font-semibold transition hover:text-cobalt xl:px-3.5 xl:text-sm", on(e.href) ? "text-cobalt" : "text-ink/75")}>
                  {e.label}<ChevronDown className={cn("h-3.5 w-3.5 transition", drop && "rotate-180")} />
                </Link>
                {drop && (
                  <ul className="absolute left-0 top-full w-64 rounded-b-xl border border-ink/10 bg-white p-2 shadow-xl shadow-cobalt/10">
                    {e.menu.map((m) => (
                      <li key={m.href}><Link href={m.href} onClick={close} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink/80 hover:bg-mist hover:text-cobalt">{m.title}</Link></li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <Link key={e.label} href={e.href} className={cn("whitespace-nowrap px-1.5 text-[0.8rem] font-semibold transition hover:text-cobalt xl:px-3.5 xl:text-sm", on(e.href) ? "text-cobalt" : "text-ink/75")}>{e.label}</Link>
            ),
          )}
        </nav>

        <Link href={BOOKING_URL} className={cn(cta, "hidden sm:inline-flex")}>Book a Call</Link>
        <button type="button" className="lg:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X className="h-6 w-6 text-cobalt" /> : <Menu className="h-6 w-6 text-cobalt" />}
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile" className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-ink/10 bg-white px-5 py-3 lg:hidden">
          {NAV.map((e) =>
            e.menu ? (
              <details key={e.label} className="group border-b border-ink/5">
                <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-semibold text-ink">{e.label}<ChevronDown className="h-4 w-4 transition group-open:rotate-180" /></summary>
                <div className="pb-2 pl-3">
                  {e.menu.map((m) => <Link key={m.href} href={m.href} onClick={close} className="block py-2 text-sm text-slate">{m.title}</Link>)}
                </div>
              </details>
            ) : (
              <Link key={e.label} href={e.href} onClick={close} className="block border-b border-ink/5 py-3 font-semibold text-ink">{e.label}</Link>
            ),
          )}
          <Link href={BOOKING_URL} onClick={close} className={cn(cta, "mt-4 w-full")}>Book a Call</Link>
        </nav>
      )}
    </header>
  );
}
