import Reveal from "@/components/Reveal";
import { Band, Close, Hero, Lines, AlsoOn, Art } from "@/components/site/pg";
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
      <Hero aside={<Art src="/nitienaa-rao-portrait.jpg" alt="Nitienaa Rao" badge={["25+", "years in the room"]} />} eyebrow="Proof" title="Named people. Real outcomes. Nothing invented." sub="This page grows slowly, on purpose. Every story here belongs to a real, named person who said yes to sharing it. No stock quotes, no “Priya S., Mumbai”." />
      <Band label="Background" title="Credentials" tone="white">
        <Lines items={[`${SITE.years} years in ${SITE.background}`, ...CREDENTIALS.map((c) => `${c.place}: ${c.what}${c.when ? `, ${c.when}` : ""}`)]} />
      </Band>
      {stories.length > 0 ? (
        <Band label="Stories" title="In their words">
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {stories.map((s) => (
              <li key={String(s.id)}>
                <Reveal className="h-full">
                  <figure className="h-full rounded-[24px] border border-ink bg-white p-7">
                    <blockquote className="font-display text-[20px] leading-snug">&ldquo;{String(s.quote || s.text || "")}&rdquo;</blockquote>
                    <figcaption className="mt-5 text-[15px] text-graphite">{String(s.name || "")}{s.role ? `, ${String(s.role)}` : ""}</figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </Band>
      ) : (
        <Band><Reveal><p className="max-w-2xl font-display text-[21px] leading-snug">The first {SITE.programme} stories are being written by the people who lived them. They&apos;ll appear here, named, with permission.</p></Reveal></Band>
      )}
      <Close title="Want to be the next story? You'll have to do the work first." primary={["Apply", "/apply"]} />
      <AlsoOn href="/stories" label="See the stories" text="More stories are on the stories page." />
    </>
  );
}
