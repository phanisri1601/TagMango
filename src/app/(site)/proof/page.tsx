import Reveal from "@/components/Reveal";
import { Band, Btn, Close, Hero, Lines, Points, AlsoOn, Art } from "@/components/site/pg";
import { siteData, siteStories } from "@/lib/site/data";
import { CREDENTIALS, SITE, meta } from "@/lib/site/facts";

export const metadata = meta(
  "Stories and outcomes from THE HUMAN OS™ | Nitienaa Rao",
  "Named people, real outcomes, shared with permission. Credentials and press for Nitienaa Rao, Transformational Identity and Leadership Coach.",
  "/proof"
);

export default async function Proof() {
  const { g } = await siteData();
  const stories = g ? await siteStories(g.userId) : [];
  return (
    <>
      <Hero aside={<Art src="/nitienaa-rao-portrait.jpg" alt="Nitienaa Rao" badge={["25+", "years in the room"]} />} eyebrow="Stories and proof" title="What change looks like in real life" sub="I invite participants to reflect on what they noticed, what they practised and what changed for them. Their experiences are their own, and I share them only with permission.">
        <Btn href="/the-human-os">Explore {SITE.programme}</Btn>
      </Hero>
      <Band label="Background" title="Credentials" tone="white">
        <Lines items={[`${SITE.years} years in ${SITE.background}`, ...CREDENTIALS.map((c) => `${c.place}: ${c.what}${c.when ? `, ${c.when}` : ""}`)]} />
      </Band>
      {stories.length > 0 ? (
        <Band label="Stories" title="In their words">
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {stories.map((s) => (
              <li key={String(s.id)}>
                <Reveal className="h-full">
                  <figure className="flex h-full flex-col rounded-[24px] border border-ink bg-white p-7">
                    {s.challenge ? <p className="mb-4 text-[15px] text-graphite"><b className="block text-[11px] uppercase tracking-[0.16em]">Starting challenge</b>{String(s.challenge)}</p> : null}
                    <blockquote className="font-display text-[20px] leading-snug">&ldquo;{String(s.quote || s.text || "")}&rdquo;</blockquote>
                    {s.change || s.highlight ? <p className="mt-4 text-[15px] text-graphite"><b className="block text-[11px] uppercase tracking-[0.16em]">What changed</b>{String(s.change || s.highlight)}</p> : null}
                    <figcaption className="mt-auto border-t border-ink/15 pt-4 text-[15px] text-graphite"><span className="font-semibold text-ink">{String(s.name || "")}</span>{s.role ? `, ${String(s.role)}` : ""}<span className="block text-[12.5px]">Shared with permission</span></figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </Band>
      ) : (
        <Band label="Stories" title="Participant stories are coming soon"><p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-graphite">The first {SITE.programme} stories will be written by the people who lived them. They&apos;ll appear here with their permission.</p></Band>
      )}
      <Band label="How a story is told" title="What each story includes" tone="white">
        <Points cols={2} items={[
          { t: "Name and role", d: "Exactly as the participant approves them." },
          { t: "Starting challenge", d: "What kept repeating before the work began." },
          { t: "Their experience", d: "In their own words." },
          { t: "Observed change", d: "What they noticed doing differently." },
          { t: "Permission", d: "Nothing is published until the participant says yes." },
        ]} />
      </Band>
      <Close title="Want to be the next story? The work comes first." primary={[`Explore ${SITE.programme}`, "/the-human-os"]} secondary={["Apply", "/apply"]} />
      <AlsoOn href="/stories" label="See the stories" text="More stories are on the stories page." />
    </>
  );
}
