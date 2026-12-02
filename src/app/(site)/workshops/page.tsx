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

const when = (iso: string) => new Date(iso).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "full", timeStyle: "short" }) + " IST";

export default async function Workshops() {
  const { g } = await siteData();
  const upcoming = g ? await siteMasterclasses(g.userId) : [];
  return (
    <>
      <Hero aside={<Art src="workshopRoom" ratio="aspect-[4/3]" badge={["1", "pattern, one sitting"]} />} eyebrow="Workshops" title="One pattern. One sitting. A small room." sub="A workshop is the quickest way to see whether this method works on you. Spoiler: it usually does, which is mildly annoying." />
      {upcoming.length > 0 ? (
        <Band label="Upcoming" title="Upcoming workshops" tone="white">
          <ul className="mt-10 grid gap-5">
            {upcoming.map((m) => (
              <li key={String(m.id)}>
                <Reveal>
                  <div className="flex flex-wrap items-center justify-between gap-5 rounded-[24px] border border-ink bg-paper p-6">
                    <div>
                      <h3 className="font-display text-[22px] font-semibold leading-tight">{String(m.title)}</h3>
                      <p className="mt-2 text-[15.5px] text-graphite">{when(String(m.startsAt))} · Online{Number(m.seats) ? ` · ${Number(m.seats)} seats` : ""}{m.price ? ` · ${String(m.price)}` : " · Free"}</p>
                    </div>
                    {g && <Btn href={`/m/${g.slug}`}>Book a seat</Btn>}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Band>
      ) : (
        <Band tone="white">
          <Reveal><p className="max-w-2xl font-display text-[22px] leading-snug">The next date isn&apos;t set yet. Get the Pattern Check and you&apos;ll hear first. One email when the date is set. That&apos;s it.</p><div className="mt-7"><Btn href="/pattern-check">Get the Pattern Check</Btn></div></Reveal>
        </Band>
      )}
      <Strip words={["One pattern", "One sitting", "A small room"]} />
      <Split image="stickyWall" label="In the room" title="What happens in the room">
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
