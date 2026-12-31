"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { LEAD_EMAIL } from "@/content/site";

const input = "w-full rounded-lg border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-cobalt focus:ring-2 focus:ring-cobalt/15";
const INTERESTS = ["Claude & AI", "AI Back Office", "Engineering Pods", "Security & IR", "Fractional Leadership", "Something else"];
const OPTIONS = {
  partner: { label: "Type of need", values: ["Overflow", "Retainer", "Both"], subject: "MSP partner enquiry" },
  incident: { label: "What is happening?", values: ["Active now", "Suspected", "Contained, need investigation", "Preparing in advance"], subject: "Security incident" },
};

export function LeadForm({ variant }: { variant: "contact" | "partner" | "incident" }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "mail">("idle");
  const extra = variant === "contact" ? null : OPTIONS[variant];

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "");
    const subject = extra ? `${extra.subject}: ${get("type")}` : "Website enquiry";
    const text = [
      `Name: ${get("name")}`, `Company: ${get("company") || "-"}`, `Email: ${get("email")}`, `Phone: ${get("phone") || "-"}`,
      extra ? `${extra.label} ${get("type")}` : `Interested in: ${f.getAll("interest").join(", ") || "-"}`,
      "", get("message"),
    ].join("\n");
    setState("sending");
    const ok = await fetch("/api/contact/", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject, text, replyTo: get("email"), website: get("website") }),
    }).then((r) => r.ok).catch(() => false);
    if (ok) return setState("sent");
    window.location.href = `mailto:${LEAD_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    setState("mail");
  }

  if (state === "sent" || state === "mail") {
    return (
      <div role="status" className="flex min-h-72 flex-col items-center justify-center text-center">
        <CheckCircle2 className="h-12 w-12 text-flame" />
        <h3 className="mt-4 text-xl font-bold text-cobalt">{state === "sent" ? "Message sent" : "Your email is ready to send"}</h3>
        <p className="mt-2 max-w-sm text-slate">
          {state === "sent" ? "Thank you. We will reply by email." : <>We opened your email app with the details filled in. Press send there, or write to <a className="font-semibold text-cobalt" href={`mailto:${LEAD_EMAIL}`}>{LEAD_EMAIL}</a>.</>}
        </p>
      </div>
    );
  }

  const label = "mb-1.5 block text-sm font-semibold text-cobalt";
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label><span className={label}>Name *</span><input className={input} name="name" required autoComplete="name" /></label>
        <label><span className={label}>Company</span><input className={input} name="company" autoComplete="organization" /></label>
        <label><span className={label}>Work email *</span><input className={input} name="email" type="email" required autoComplete="email" /></label>
        <label><span className={label}>Phone</span><input className={input} name="phone" type="tel" autoComplete="tel" /></label>
      </div>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {extra ? (
        <label className="block"><span className={label}>{extra.label}</span>
          <select className={input} name="type">{extra.values.map((v) => <option key={v}>{v}</option>)}</select>
        </label>
      ) : (
        <fieldset>
          <legend className={label}>What can we help with?</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {INTERESTS.map((i) => <label key={i} className="flex items-center gap-2 text-sm text-slate"><input type="checkbox" name="interest" value={i} className="h-4 w-4 accent-[#1e22b4]" /> {i}</label>)}
          </div>
        </fieldset>
      )}
      <label className="block"><span className={label}>Message</span><textarea className={input} name="message" rows={4} /></label>
      <button type="submit" disabled={state === "sending"} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-flame px-6 py-3.5 text-sm font-bold text-white transition hover:bg-flame-600 disabled:opacity-60">
        {state === "sending" ? "Sending..." : "Send"} <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
