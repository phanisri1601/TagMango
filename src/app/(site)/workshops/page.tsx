import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Band, Btn, Hero, Lines, Points, AlsoOn, Art, Split, Strip } from "@/components/site/pg";
import { siteData, siteMasterclasses } from "@/lib/site/data";
import { meta } from "@/lib/site/facts";

export const metadata = meta(
  "Leadership workshops | Nitienaa Rao",
  "Small, live leadership workshops on one pattern at a time. Real dates, real seats, clear prices.",
  "/workshops"
);

const when = (iso: string) => new Date(iso).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "full", timeStyle: "short" });

export default async function Workshops() {
  const { g } = await siteData();
  const upcoming = g ? await siteMasterclasses(g.userId) : [];
  return (
    <>
      <Hero aside={<Art src="workshopRoom" ratio="aspect-[4/3]" badge={["1", "pattern, one sitting"]} />} eyebrow="Events and workshops" title="One conversation can change what you notice." sub="My workshops create space to examine a specific leadership or identity pattern and explore how it shows up in your everyday decisions.">
        <Btn href="#dates">View upcoming workshops</Btn>
      </Hero>
      {upcoming.length > 0 ? (
        <Band id="dates" label="Dates" title="Upcoming workshops" tone="white">
          <ul className="mt-10 grid gap-5">
            {upcoming.map((m) => (
              <li key={String(m.id)}>
                <Reveal>
                  <div className="rounded-[24px] border border-ink bg-paper p-6">
                    <div className="flex flex-wrap items-start justify-between gap-5">
                      <div className="max-w-2xl">
                        <h3 className="font-display text-[22px] font-semibold leading-tight">{String(m.title)}</h3>
                        {m.topic || m.description ? <p className="mt-2 line-clamp-2 text-[15.5px] text-graphite">{String(m.topic || m.description)}</p> : null}
                      </div>
                      {g && <Btn href={`/m/${g.slug}`}>Register</Btn>}
                    </div>
                    <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-ink/15 pt-4 sm:grid-cols-5">
                      {[["Date and time", when(String(m.startsAt))], ["Time zone", "India (IST)"], ["Format", "Live, online"], ["Fee", m.price ? String(m.price) : "Free"], ["Availability", Number(m.seats) ? `${Number(m.seats)} seats` : "Open"]].map(([k, v]) => <div key={k}><dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-graphite">{k}</dt><dd className="mt-1 text-[14.5px] font-semibold">{v}</dd></div>)}
                    </dl>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Band>
      ) : (
        <Band id="dates" tone="white">
          <Reveal><p className="max-w-2xl font-display text-[22px] leading-snug">I&apos;ll share the next date here as soon as it is confirmed.</p><p className="mt-3 max-w-xl text-[16px] text-graphite">Leave your details with The Pattern Check to hear when it opens.</p><div className="mt-7"><Btn href="/pattern-check">Get The Pattern Check</Btn></div></Reveal>
        </Band>
      )}
      <Strip words={["One pattern", "One sitting", "A small room"]} />
      <Split image="stickyWall" label="Inside a workshop" title="What happens in the room">
        <Lines items={["How a pattern works, with examples", "Mapping your own, in a guided exercise", "Questions, then the next step"]} />
        <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-graphite">After booking you get a confirmation email with the joining link, and a reminder before it starts.</p>
      </Split>
      <Band label="The sitting" title="How a workshop runs" tone="white">
        <Points cols={2} items={[
          { t: "Arrive and settle in", d: "A short welcome and what we will cover." },
          { t: "How a pattern works", d: "The idea behind the Pattern Check, with examples." },
          { t: "Map your own", d: "A guided exercise on the situation where you keep reacting the same way." },
          { t: "Questions and next step", d: "Open questions, then how to take it further." },
        ]} />
      </Band>
      <Band label="Before and after" title="Reminders, so you don't have to remember">
        <Points cols={2} items={[
          { t: "On booking", d: "A confirmation email with your joining link." },
          { t: "24 hours before", d: "A WhatsApp reminder, if you opted in." },
          { t: "3 hours and 1 hour", d: "Two more nudges with the link." },
          { t: "After", d: "A replay, if you miss it." },
        ]} />
      </Band>
      <AlsoOn href="/events" label="See all events and masterclasses" text="Free live masterclasses and past sessions are on the events page." />
    </>
  );
}
