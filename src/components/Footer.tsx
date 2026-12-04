import Link from "next/link";
import Image from "next/image";
import { Logo } from "./ui";
import { InView, Magnetic, Words } from "./home/motion";
import { idx } from "./home/stagger";
import FooterNewsletter from "./nav/FooterNewsletter";
import { BRAND } from "@/lib/brand";
import { SITE, WHATSAPP_URL } from "@/lib/site/facts";
import SocialIcon from "./SocialIcon";
import { FOOTER_COLUMNS, LEGAL, MENTOR, SOCIALS } from "@/lib/home/content";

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
          <Logo src="/nr-logo.png" width={1376} height={552} imageClassName="w-[220px] sm:w-[240px]" />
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
                    <SocialIcon name={s.name} className="h-[18px] w-[18px]" />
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
        <p className="select-none whitespace-nowrap font-display text-[13.2vw] font-bold leading-[0.85] tracking-[-0.05em] text-white/[0.06] xl:text-[176px]">
          <Words>{BRAND}</Words>
        </p>
      </InView>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className={`ds-container flex flex-col gap-4 py-7 text-[13.5px] text-white/50 md:flex-row md:items-center md:justify-between ${WHATSAPP_URL ? "pb-24 md:pb-7 md:!pr-24" : ""}`}>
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
      {WHATSAPP_URL && (
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_14px_30px_-10px_rgba(0,0,0,0.45)] transition-transform hover:scale-105">
          <SocialIcon name="WhatsApp" className="h-7 w-7" />
        </a>
      )}
    </footer>
  );
}
