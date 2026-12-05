"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cx } from "@/components/home/primitives";

type Kind = "resource" | "apply" | "contact";

const field = "w-full rounded-[14px] border border-ink/25 bg-white px-4 py-3.5 text-[16px] text-ink outline-none transition placeholder:text-graphite/70 focus:border-ink";
const lab = "mb-1.5 block text-[13px] font-semibold text-ink";

export const FOR_OPTIONS = [
  ["human-os", "THE HUMAN OS™"],
  ["mentorship", "Private Mentorship"],
  ["workshop", "A workshop"],
  ["organisation", "For my organisation"],
  ["unsure", "Not sure yet"],
] as const;

const HEARD = ["LinkedIn", "Instagram", "A friend or colleague", "Search", "A talk or podcast", "Somewhere else"];
const TOPICS = ["General question", "Invoice or refund", "Media and speaking", "Something else"];

/** One form component for the three website forms. Every field is a real, labelled input. */
export default function SiteForm({ kind, defaultFor = "", done, wide = false }: { kind: Kind; defaultFor?: string; done: React.ReactNode; wide?: boolean }) {
  const [f, setF] = useState<Record<string, string | boolean>>({ offer: FOR_OPTIONS.some(([k]) => k === defaultFor) ? defaultFor : "", newsletter: false, consent: false });
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState<{ url?: string | null } | null>(null);
  const set = (k: string, v: string | boolean) => setF((x) => ({ ...x, [k]: v }));
  const v = (k: string) => String(f[k] || "");
  // links such as /contact?topic=media open the form with the topic already chosen
  useEffect(() => {
    const t = new URLSearchParams(location.search).get("topic");
    if (kind === "contact" && (t === "speaking" || t === "media")) set("topic", "Media and speaking");
  }, [kind]);
  const full = wide ? "sm:col-span-2" : "";

  if (ok) return (
    <div role="status" className="rounded-[24px] border border-ink bg-white p-7">
      <div className="text-[17px] leading-relaxed">{done}</div>
      {ok.url && <a href={ok.url} target="_blank" rel="noreferrer" className="mt-5 inline-block rounded-full bg-ink px-6 py-3 text-[15px] font-semibold text-white">Download it here</a>}
    </div>
  );

  const privacy = <label className={cx("flex gap-3 text-[14px] leading-snug text-graphite", full)}><input type="checkbox" required checked={!!f.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-0.5 h-4 w-4 accent-ink" /><span>I&apos;ve read the <Link href="/privacy" className="underline">privacy policy</Link>.</span></label>;

  return (
    <form
      className={wide ? "grid gap-x-5 gap-y-4 sm:grid-cols-2" : "space-y-4"}
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true); setMsg("");
        const src = new URLSearchParams(location.search).get("src") || "";
        const r = await fetch("/api/public/site", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ kind, name: v("name"), email: v("email"), phone: v("phone"), whatsappOptIn: v("phone").replace(/\D/g, "").length >= 10, consent: !!f.consent, newsletter: !!f.newsletter, message: v("message"), topic: v("topic"), src, answers: { timezone: v("timezone"), change: v("change"), offer: v("offer"), location: v("location"), role: v("role"), pattern: v("pattern"), tried: v("tried"), hours: v("hours"), team: v("team"), heard: v("heard"), whatsapp: v("phone") } }),
        }).then((x) => x.json()).catch(() => ({ error: "Network error. Try again." }));
        setBusy(false);
        if (r.error) return setMsg(r.error);
        setOk({ url: r.url });
      }}
    >
      <div><label className={lab} htmlFor="f-name">{kind === "resource" ? "First name" : "Full name"}</label><input id="f-name" autoComplete="name" className={field} value={v("name")} onChange={(e) => set("name", e.target.value)} required /></div>
      <div><label className={lab} htmlFor="f-email">Email</label><input id="f-email" type="email" autoComplete="email" className={field} value={v("email")} onChange={(e) => set("email", e.target.value)} required /></div>
      {kind !== "contact" && <div><label className={lab} htmlFor="f-phone">WhatsApp number <span className="font-normal text-graphite">(optional, with country code)</span></label><input id="f-phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" className={field} value={v("phone")} onChange={(e) => set("phone", e.target.value)} /></div>}

      {kind === "apply" && (
        <>
          <div><label className={lab} htmlFor="f-loc">Where are you based?</label><select id="f-loc" className={field} value={v("location")} onChange={(e) => set("location", e.target.value)} required><option value="">Choose one</option><option>India</option><option>Gulf</option><option>Elsewhere</option></select></div>
          <div><label className={lab} htmlFor="f-tz">Your time zone</label><input id="f-tz" placeholder="e.g. IST, GST (Dubai)" className={field} value={v("timezone")} onChange={(e) => set("timezone", e.target.value)} required /></div>
          <div><label className={lab} htmlFor="f-role">Your role</label><input id="f-role" placeholder="e.g. VP Sales, fintech" className={field} value={v("role")} onChange={(e) => set("role", e.target.value)} required /></div>
          <div><label className={lab} htmlFor="f-offer">Programme interest</label><select id="f-offer" className={field} value={v("offer")} onChange={(e) => set("offer", e.target.value)} required><option value="">Choose one</option>{FOR_OPTIONS.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></div>
          <div className={full}><label className={lab} htmlFor="f-pat">What keeps happening?</label><textarea id="f-pat" rows={4} placeholder="Describe the pattern in a few lines. Bluntness welcome." className={field} value={v("pattern")} onChange={(e) => set("pattern", e.target.value)} required /></div>
          <div className={full}><label className={lab} htmlFor="f-change">What would you like to change?</label><textarea id="f-change" rows={3} className={field} value={v("change")} onChange={(e) => set("change", e.target.value)} required /></div>
          <div className={full}><label className={lab} htmlFor="f-tried">What have you already tried? <span className="font-normal text-graphite">(optional)</span></label><textarea id="f-tried" rows={3} className={field} value={v("tried")} onChange={(e) => set("tried", e.target.value)} /></div>
          {v("offer") === "human-os" && <div><label className={lab} htmlFor="f-hrs">Can you give about 4 hours a week for 6 weeks?</label><select id="f-hrs" className={field} value={v("hours")} onChange={(e) => set("hours", e.target.value)} required><option value="">Choose one</option><option>Yes</option><option>Probably</option><option>Not right now</option></select></div>}
          {v("offer") === "organisation" && <div className={full}><label className={lab} htmlFor="f-team">Team size and timeline</label><input id="f-team" className={field} value={v("team")} onChange={(e) => set("team", e.target.value)} required /></div>}
          <div><label className={lab} htmlFor="f-heard">How did you hear about me? <span className="font-normal text-graphite">(optional)</span></label><select id="f-heard" className={field} value={v("heard")} onChange={(e) => set("heard", e.target.value)}><option value="">Choose one</option>{HEARD.map((h) => <option key={h}>{h}</option>)}</select></div>
        </>
      )}

      {kind === "contact" && (
        <>
          <div><label className={lab} htmlFor="f-topic">Topic</label><select id="f-topic" className={field} value={v("topic")} onChange={(e) => set("topic", e.target.value)} required><option value="">Choose one</option>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select></div>
          <div className={full}><label className={lab} htmlFor="f-msg">Message</label><textarea id="f-msg" rows={5} className={field} value={v("message")} onChange={(e) => set("message", e.target.value)} required /></div>
        </>
      )}

      {kind === "resource" && <label className={cx("flex gap-3 text-[14px] leading-snug text-graphite", full)}><input type="checkbox" checked={!!f.newsletter} onChange={(e) => set("newsletter", e.target.checked)} className="mt-0.5 h-4 w-4 accent-ink" /><span>Send me the occasional note from Nitienaa. Unsubscribe whenever.</span></label>}
      {privacy}
      {msg && <p role="alert" className={cx("text-[14px] text-[#b3261e]", full)}>{msg}</p>}
      <div className={full}><button disabled={busy} className="rounded-full bg-ink px-8 py-3.5 text-[15px] font-semibold text-white transition hover:bg-black disabled:opacity-60">{busy ? "Sending…" : kind === "resource" ? "Send me The Pattern Check" : kind === "apply" ? "Submit my application" : "Send your message"}</button></div>
    </form>
  );
}
