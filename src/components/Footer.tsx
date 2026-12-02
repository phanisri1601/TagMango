import Link from "next/link";
import Image from "next/image";
import { Logo } from "./ui";
import { InView, Magnetic, Words } from "./home/motion";
import { idx } from "./home/stagger";
import FooterNewsletter from "./nav/FooterNewsletter";
import { BRAND } from "@/lib/brand";
import { SITE } from "@/lib/site/facts";
import { FOOTER_COLUMNS, LEGAL, MENTOR, SOCIALS } from "@/lib/home/content";

const SOCIAL_PATHS: Record<(typeof SOCIALS)[number]["name"], string> = {
  X: "M18.9 2H22l-7 8 8.2 12h-6.4l-5-7.3L6 22H2.9l7.5-8.6L2.5 2h6.6l4.5 6.6L18.9 2Z",
  Facebook: "M14 8V6c0-.9.6-1 1-1h3V1h-4c-4 0-5 3-5 5v2H6v4h3v11h5V12h3.5l.5-4Z",
  Instagram: "M12 7a5 5 0 1 0 5 5 5 5 0 0 0-5-5Zm0 8a3 3 0 1 1 3-3 3 3 0 0 1-3 3Zm5-9.5a1.2 1.2 0 1 0 1.2 1.2A1.2 1.2 0 0 0 17 5.5ZM16 2H8a6 6 0 0 0-6 6v8a6 6 0 0 0 6 6h8a6 6 0 0 0 6-6V8a6 6 0 0 0-6-6Z",
  LinkedIn: "M4 9h4v12H4Zm2-6a2 2 0 1 1-2 2 2 2 0 0 1 2-2Zm4 6h4v2c.6-1 2-2.3 4-2.3 4 0 4.5 2.6 4.5 6V21h-4v-5.3c0-1.3 0-3-1.8-3S15 14 15 15.6V21h-4Z",
  YouTube: "M23 7.2a3 3 0 0 0-2-2.1C19.2 4.6 12 4.6 12 4.6s-7.2 0-9 .5a3 3 0 0 0-2 2.1A31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2 2.1c1.8.5 9 .5 9 .5s7.2 0 9-.5a3 3 0 0 0 2-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15V9l6 3Z",
};

/** Site footer shared by every public page: newsletter band, brand + three link columns, wordmark, legal bar. */
export default function Footer() {
  const socials = SOCIALS.filter((s) => s.href);
  return (
    <footer className="bg-dark text-white" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">Site footer</h2>

      {/* 5 — Newsletter band */}
      <div className="border-b border-white/10">
        <InView className="ds-container grid gap-10 py-14 md:py-16 lg:grid-cols-12 lg:items-center">
          <div className="m-up lg:col-span-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-white/50">Newsletter</p>
            <p className="mt-3 font-display text-[32px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[40px]">
              One note a fortnight. <em className="font-serif font-medium italic text-mist">Unsubscribe whenever.</em>
            </p>
            <p className="mt-3 max-w-md text-[15.5px] leading-relaxed text-white/60">Sign up and get The Pattern Check, then the occasional note from Nitienaa.</p>
          </div>
          <div className="m-up lg:col-span-6 lg:col-start-7" style={idx(1)}>
            <FooterNewsletter />
          </div>
        </InView>
      </div>

      {/* 1–4 — Brand + columns */}
      <InView step={90} className="ds-container grid gap-12 py-16 md:py-20 lg:grid-cols-12 lg:gap-8">
        <div className="m-up lg:col-span-4">
          <Logo src="/NR%20-%20Logo%20(2)-Photoroom.png" imageClassName="w-[148px]" />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/60">
            {SITE.name}, {SITE.title}. Working with capable senior professionals who are stuck in a pattern they can see but can&apos;t stop.
          </p>
          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3 pr-5">
            <Image src={MENTOR.photo} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover object-top grayscale" />
            <p className="text-[13.5px] leading-snug text-white/70"><span className="font-serif text-[16px] italic text-white">&ldquo;When a pattern has a name, it loses some of its grip.&rdquo;</span><br />{MENTOR.name}</p>
          </div>
          {SITE.email && <p className="mt-5 text-[15px]"><a href={`mailto:${SITE.email}`} className="underline underline-offset-4 hover:text-white/80">{SITE.email}</a></p>}
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-2" aria-label="Social media">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-ink">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d={SOCIAL_PATHS[s.name]} /></svg>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8 lg:pl-12">
          {FOOTER_COLUMNS.map((col, ci) => (
            <div key={col.title} className="m-up" style={idx(ci + 1)}>
              <h3 className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-white/45">{col.title}</h3>
              <ul className="mt-5 space-y-3.5">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="group inline-flex items-center gap-1.5 text-[15px] text-white/75 transition-colors hover:text-white">
                      <span className="m-underline">{label}</span>
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M7 17 17 7M8 7h9v9" /></svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </InView>

      {/* oversized wordmark */}
      <InView aria-hidden className="ds-container overflow-hidden" threshold={0.3}>
        <p className="select-none whitespace-nowrap font-display text-[15vw] font-bold leading-[0.85] tracking-[-0.05em] text-white/[0.06] xl:text-[200px]">
          <Words>{BRAND}</Words>
        </p>
      </InView>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="ds-container flex flex-col gap-4 py-7 text-[13.5px] text-white/50 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Magnetic>
              <a href="#top" aria-label="Back to top" className="group grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-ink">
                <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 19V5M6 11l6-6 6 6" /></svg>
              </a>
            </Magnetic>
            <p>© {new Date().getFullYear()} {BRAND}. All rights reserved.</p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL.map(([label, href]) => (
              <li key={href}><Link href={href} className="m-underline transition-colors hover:text-white">{label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
