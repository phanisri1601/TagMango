import { NextResponse } from "next/server";
import { store } from "@/lib/db";
import { rateLimited } from "@/lib/ratelimit";
import { alertCoach, mark, sourceFor, upsertLead } from "@/lib/growth/core";
import { readPerson } from "@/lib/growth/person";
import { siteGrowth } from "@/lib/site/data";

const clip = (v: unknown, n = 1500) => String(v ?? "").trim().slice(0, n);

/** Forms on the public website: free resource (lead magnet), application, contact. All connect to the same lead record and workflows. */
export async function POST(req: Request) {
  if (await rateLimited("site", 12)) return NextResponse.json({ error: "Too many requests. Try again in a minute." }, { status: 429 });
  const body = await req.json().catch(() => ({}));
  const g = await siteGrowth();
  if (!g) return NextResponse.json({ error: "This site is not set up yet" }, { status: 503 });
  const kind = String(body.kind || "");
  const p = readPerson(body);
  if ("error" in p) return NextResponse.json({ error: p.error }, { status: 400 });
  const src = await sourceFor(g.userId, String(body.src || ""));

  if (kind === "contact") {
    const message = clip(body.message);
    if (message.length < 5) return NextResponse.json({ error: "Write a short message" }, { status: 400 });
    if (!body.consent) return NextResponse.json({ error: "Please tick the box to continue" }, { status: 400 });
    await alertCoach(g.userId, `Website message from ${p.person.name} (${p.person.email}). Topic: ${clip(body.topic, 60) || "General"}\n${message}`);
    return NextResponse.json({ ok: true });
  }
  if (!body.consent) return NextResponse.json({ error: "Please tick the box to continue" }, { status: 400 });

  const lead = await upsertLead(g.userId, { ...p.person, source: src, consent: true });
  if (kind === "resource") {
    await mark(g.userId, lead.id, "resource", { detail: "Free resource form" });
    return NextResponse.json({ ok: true, url: g.resourceUrl ? String(g.resourceUrl) : null });
  }
  if (kind === "apply") {
    const a = body.answers || {};
    const offer = clip(a.offer, 30);
    const label: Record<string, string> = { "human-os": "THE HUMAN OS™", mentorship: "Private Mentorship", workshop: "A workshop", organisation: "For my organisation", unsure: "Not sure yet" };
    const application = { offer, offerName: label[offer] || "Not sure yet", location: clip(a.location, 40), role: clip(a.role, 120), timezone: clip(a.timezone, 60), change: clip(a.change), pattern: clip(a.pattern), tried: clip(a.tried), hours: clip(a.hours, 40), team: clip(a.team, 300), heard: clip(a.heard, 60), whatsapp: clip(a.whatsapp, 30), at: new Date().toISOString() };
    if (!application.pattern) return NextResponse.json({ error: "Tell me a little about what keeps happening" }, { status: 400 });
    if (!application.offer || !application.location || !application.role) return NextResponse.json({ error: "Please fill in every required field" }, { status: 400 });
    await store.write([{ type: "update", coll: "crm", id: lead.id, patch: { application } }]);
    await mark(g.userId, lead.id, "applied", { detail: `${application.offerName}: ${application.pattern.slice(0, 140)}` });
    await alertCoach(g.userId, `New application for ${application.offerName} from ${lead.name} (${lead.email}), ${application.role}, based in ${application.location}.\nWhat keeps happening: ${application.pattern}${application.change ? `\nWants to change: ${application.change}` : ""}${application.timezone ? `\nTime zone: ${application.timezone}` : ""}${application.tried ? `\nTried: ${application.tried}` : ""}${application.hours ? `\nHours: ${application.hours}` : ""}${application.team ? `\nTeam and timeline: ${application.team}` : ""}${application.whatsapp ? `\nWhatsApp: ${application.whatsapp}` : ""}\nOpen Growth › Leads to see the card.`);
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ error: "Unknown form" }, { status: 400 });
}
