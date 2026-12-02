import Link from "next/link";
import { Band, Btn, Hero, AlsoOn, Art } from "@/components/site/pg";
import Reveal from "@/components/Reveal";
import { PRICE, SITE, meta } from "@/lib/site/facts";

export const metadata = meta(
  "Leadership coaching and executive mentoring programmes | Nitienaa Rao",
  "Four ways to work with Nitienaa Rao, from a free Pattern Check to THE HUMAN OS™, a six-week leadership cohort. Prices shown.",
  "/programmes"
);

const COLS = [
  { name: SITE.programme, href: "/the-human-os", best: "Senior professionals ready to work alongside peers", format: "Six-week leadership cohort, live, 20 to 25 seats", price: PRICE.text, next: "Apply" },
  { name: "Private Mentorship", href: "/private-mentorship", best: "Leaders who need privacy or their own pace", format: "One-to-one executive mentoring", price: "By application", next: "Apply" },
  { name: "Workshops", href: "/workshops", best: "Trying the method on one pattern", format: "Small group, live", price: "See dates", next: "See dates" },
  { name: "For Organisations", href: "/for-organisations", best: "Leadership teams", format: "Designed with you", price: "By application", next: "Start a conversation" },
];

export default function Programmes() {
  return (
    <>
      <Hero aside={<Art src="groupSession" ratio="aspect-[4/3]" />} eyebrow="Programmes" title="Four ways in. One of them is free." sub="Every programme works on the same thing: the one pattern that keeps costing you. The difference is the room you do it in, and how many people are in it with you." />
      <Band tone="white">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {COLS.map((c, i) => (
            <li key={c.name}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col rounded-[24px] border border-ink bg-paper p-6">
                  <h2 className="font-display text-[clamp(20px,1.9vw,24px)] font-semibold leading-[1.15] tracking-[-0.015em]"><Link href={c.href} className="hover:underline">{c.name}</Link></h2>
                  <dl className="mt-5 flex-1 space-y-4 text-[15.5px]">
                    <div><dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-graphite">Best for</dt><dd className="mt-1">{c.best}</dd></div>
                    <div><dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-graphite">Format</dt><dd className="mt-1">{c.format}</dd></div>
                    <div><dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-graphite">Price</dt><dd className="mt-1 font-display text-[22px] font-semibold">{c.price}</dd></div>
                  </dl>
                  <div className="mt-6"><Btn href={c.href} className="w-full">{c.next}</Btn></div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Band>
      <Band>
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal><div className="h-full rounded-[24px] border border-ink/20 p-7"><h2 className="font-display text-[clamp(20px,1.9vw,24px)] font-semibold leading-[1.15] tracking-[-0.015em]">Free first step</h2><p className="mt-3 text-graphite">Not ready for any of these? Fair. Start with the Pattern Check. Five minutes, one PDF, no sales call.</p><div className="mt-5"><Btn href="/pattern-check" variant="outline">Get the Pattern Check</Btn></div></div></Reveal>
          <Reveal delay={0.08}><div className="h-full rounded-[24px] border border-ink/20 p-7"><h2 className="font-display text-[clamp(20px,1.9vw,24px)] font-semibold leading-[1.15] tracking-[-0.015em]">Not sure which fits</h2><p className="mt-3 text-graphite">Apply and tell me where you&apos;re stuck. I&apos;ll tell you straight, including if the answer is &ldquo;none of them&rdquo;.</p><div className="mt-5"><Btn href="/apply" variant="outline">Apply</Btn></div></div></Reveal>
        </div>
      </Band>
      <AlsoOn href="/courses" label="Browse the full course list" text="Looking for the full catalogue of courses, masterclasses and guides?" />
    </>
  );
}
