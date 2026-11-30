"use client";
import { useState } from "react";
import { cx } from "@/components/home/primitives";

/**
 * Footer sign-up. There is no separate newsletter service, so this uses the site's existing free-resource
 * lead form (/api/public/site, kind "resource"): it adds the person to the lead list and emails the free guide.
 * Success is only shown when the server confirms it.
 */
export default function FooterNewsletter() {
  const [f, setF] = useState({ name: "", email: "", consent: false });
  const [state, setState] = useState<"idle" | "busy" | "ok">("idle");
  const [err, setErr] = useState("");

  if (state === "ok")
    return (
      <div role="status" className="rounded-2xl border border-white/15 bg-white/[0.04] p-5">
        <p className="text-[16px] font-semibold text-white">You&apos;re on the list.</p>
        <p className="mt-1 text-[14px] text-white/60">Check your inbox: your free guide is on its way.</p>
      </div>
    );

  const field = "h-12 w-full rounded-[10px] border border-white/15 bg-white/[0.06] px-4 text-[15px] text-white outline-none transition placeholder:text-white/40 focus:border-white/60";
  return (
    <form
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        setErr("");
        if (!f.name.trim()) return setErr("Enter your name.");
        if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) return setErr("Enter a valid email address.");
        if (!f.consent) return setErr("Please tick the box to continue.");
        setState("busy");
        const r = await fetch("/api/public/site", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ kind: "resource", name: f.name.trim(), email: f.email.trim(), consent: true, src: new URLSearchParams(location.search).get("src") || "footer" }),
        })
          .then((x) => x.json())
          .catch(() => ({ error: "Network error. Please try again." }));
        if (r.error) {
          setState("idle");
          return setErr(r.error);
        }
        setState("ok");
      }}
      className="space-y-3"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label><span className="sr-only">Name</span><input className={field} placeholder="Your name" autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
        <label><span className="sr-only">Email</span><input className={field} type="email" placeholder="Email address" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
      </div>
      <label className="flex items-start gap-2.5 text-[13px] leading-snug text-white/55">
        <input type="checkbox" checked={f.consent} onChange={(e) => setF({ ...f, consent: e.target.checked })} className="mt-0.5 h-4 w-4 accent-white" />
        <span>Email me the free guide, learning insights and updates. I can unsubscribe any time. I have read the <a href="/privacy" className="underline underline-offset-2 hover:text-white">privacy policy</a>.</span>
      </label>
      {err && <p role="alert" className="text-[13.5px] text-[#ffb4a8]">{err}</p>}
      <button disabled={state === "busy"} className={cx("m-sheen inline-flex h-12 w-full items-center justify-center rounded-[10px] bg-white px-6 text-[15px] font-semibold text-ink transition hover:bg-paper disabled:opacity-60 sm:w-auto")}>
        {state === "busy" ? "Subscribing…" : "Subscribe"}
      </button>
    </form>
  );
}
