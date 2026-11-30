import Link from "next/link";
import Reveal from "./Reveal";
import { Logo } from "./ui";
import { BRAND } from "@/lib/brand";
import { accent, eyebrow } from "./home/type";

const links = [
  ["About", "/about"],
  ["Programme", "/programme"],
  ["Events", "/events"],
  ["Apply", "/apply"],
  ["Blog", "/blog"],
  ["Free resource", "/free-resource"],
  ["Pricing", "/pricing"],
  ["Learner login", "/portal"],
  ["Creator login", "/login"],
];

const legal = [["Contact", "/contact"], ["Press and media", "/press"], ["Privacy Policy", "/privacy"], ["Terms of Use", "/terms"], ["Refund Policy", "/refund-policy"]];

/** Closing call to action and site links, shared by the home page and the public pages. */
export default function Footer() {
  return (
    <section className="relative bg-[#f4f2ed] px-2 pb-2 pt-2">
      <div className="on-dark relative overflow-hidden rounded-[32px] bg-[#141413] text-white">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2">
          {[0, 1, 2, 3].map((i) => <span key={i} className="animate-ripple absolute inset-0 rounded-full border border-white/15" style={{ animationDelay: `${i * 2}s` }} />)}
        </div>
        <Reveal className="relative mx-auto max-w-3xl px-6 pb-20 pt-24 text-center md:pb-28 md:pt-32">
          <p className={`text-white/55 ${eyebrow}`}>The next move is yours</p>
          <h2 className="mt-5 font-display text-[clamp(40px,7vw,86px)] font-bold leading-[1.02] tracking-[-0.025em]">Change what <span className={`block ${accent}`}>happens next.</span></h2>
          <p className="mx-auto mt-6 max-w-md text-[17px] leading-relaxed text-white/65">Begin with the free Pattern Check. It takes about five minutes.</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/pattern-check" className="rounded-full bg-[#f4f2ed] px-8 py-4 text-[15px] font-semibold text-[#141413] transition hover:bg-white">Take the free Pattern Check</Link>
            <Link href="/apply" className="rounded-full border border-white/20 px-8 py-4 text-[15px] font-semibold transition hover:border-white">Apply to the programme</Link>
          </div>
        </Reveal>

        <div className="relative mx-auto grid max-w-[1180px] gap-10 border-t border-white/10 px-6 py-12 md:grid-cols-[1.1fr_2fr] md:px-10">
          <div>
            <Logo className="-ml-3" imageClassName="w-[190px]" src="/NR%20-%20Logo%20(2)-Photoroom.png" />
            <p className="mt-1 max-w-xs text-[14px] leading-relaxed text-white/55">Transformational identity mentoring for capable people ready to respond differently.</p>
          </div>
          <div className="grid grid-cols-2 content-start gap-4 text-[14px] sm:grid-cols-3">
            {links.map(([l, h]) => <Link key={l} href={h} className="w-fit text-white/75 transition hover:translate-x-1 hover:text-white">{l}</Link>)}
          </div>
        </div>

        <div className="relative mx-auto flex max-w-[1180px] flex-col gap-4 border-t border-white/10 px-6 py-7 text-[12.5px] text-white/45 md:flex-row md:items-center md:justify-between md:px-10">
          <div className="flex flex-wrap gap-x-6 gap-y-2">{legal.map(([l, h]) => <Link key={l} href={h} className="hover:text-white">{l}</Link>)}</div>
          <p>{BRAND} © {new Date().getFullYear()}. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
}
