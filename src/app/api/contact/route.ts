import { NextResponse } from "next/server";
import { LEAD_EMAIL } from "@/content/site";

/**
 * Emails website enquiries to LEAD_EMAIL through Resend when RESEND_API_KEY is
 * set in Vercel. Without it this returns 503 and the form falls back to opening
 * the visitor's email app.
 */
export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ ok: false }, { status: 503 });
  const body = await req.json().catch(() => null);
  const subject = typeof body?.subject === "string" ? body.subject.slice(0, 150) : "";
  const text = typeof body?.text === "string" ? body.text.slice(0, 6000) : "";
  const replyTo = typeof body?.replyTo === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.replyTo) ? body.replyTo : undefined;
  if (body?.website) return NextResponse.json({ ok: true }); // honeypot: drop bots quietly
  if (!subject || !text || !replyTo) return NextResponse.json({ ok: false }, { status: 400 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.RESEND_FROM ?? "KOV Website <onboarding@resend.dev>", to: LEAD_EMAIL, reply_to: replyTo, subject, text }),
  });
  if (!res.ok) console.error("Resend rejected the enquiry", res.status, (await res.text()).slice(0, 500));
  return NextResponse.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
}
