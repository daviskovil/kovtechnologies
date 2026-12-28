"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BUCKETS, EMAIL } from "@/content/site";

const input =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-cobalt focus:ring-2 focus:ring-cobalt/15";

function Label({ children }: { children: React.ReactNode }) {
  return <label className="mb-1.5 block text-sm font-semibold text-cobalt">{children}</label>;
}

/**
 * No backend yet: submitting opens the visitor's email app with the message
 * pre-filled, addressed to info@. Swap `onSubmit` for a server action later.
 */
export function LeadForm({ variant }: { variant: "contact" | "partner" | "incident" }) {
  const [sent, setSent] = useState(false);
  const partner = variant === "partner";
  const incident = variant === "incident";

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const buckets = f.getAll("buckets").join(", ");
    const lines = [
      `Name: ${f.get("name")}`,
      partner ? `Firm: ${f.get("company")}` : `Company: ${f.get("company")}`,
      `Email: ${f.get("email")}`,
      !partner ? `Phone: ${f.get("phone") || "-"}` : "",
      incident ? `Status: ${f.get("status")}` : partner ? `Type of need: ${f.get("need")}` : `Services needed: ${buckets || "-"}`,
      "",
      `${f.get("message") || ""}`,
    ].filter((l) => l !== "");
    const subject = incident ? `Security incident: ${f.get("status")}` : partner ? "Incident response partnership enquiry" : "Website enquiry";
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex min-h-72 flex-col items-center justify-center text-center">
        <CheckCircle2 className="h-12 w-12 text-flame" />
        <h3 className="mt-4 text-xl font-bold text-cobalt">Your email is ready to send</h3>
        <p className="mt-2 max-w-sm text-slate">
          We opened your email app with the details filled in. Press send there. Or email us directly at{" "}
          <a className="font-semibold text-cobalt" href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div><Label>Name *</Label><input className={input} name="name" required /></div>
        <div><Label>{partner ? "Firm *" : "Company"}</Label><input className={input} name="company" required={partner} /></div>
      </div>
      <div className={`grid gap-5 ${partner ? "" : "sm:grid-cols-2"}`}>
        <div><Label>Email *</Label><input className={input} name="email" type="email" required /></div>
        {!partner && <div><Label>Phone</Label><input className={input} name="phone" type="tel" /></div>}
      </div>
      {incident ? (
        <div>
          <Label>What is happening?</Label>
          <select className={input} name="status" defaultValue="Active now">
            <option>Active now</option><option>Suspected</option><option>Already contained, need investigation</option><option>Preparing in advance</option>
          </select>
        </div>
      ) : partner ? (
        <div>
          <Label>Type of need</Label>
          <select className={input} name="need" defaultValue="Overflow">
            <option>Overflow</option><option>Retainer</option><option>Both</option>
          </select>
        </div>
      ) : (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-cobalt">What do you need?</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {BUCKETS.map((b) => (
              <label key={b.slug} className="flex items-center gap-2 text-sm text-slate">
                <input type="checkbox" name="buckets" value={b.title} className="h-4 w-4 accent-[#1e22b4]" /> {b.title}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div><Label>Message</Label><textarea className={input} name="message" rows={4} /></div>
      <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cta px-6 py-3.5 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-flame/25 transition hover:brightness-105">
        {incident ? "Report incident" : partner ? "Request a call" : "Send message"} <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
