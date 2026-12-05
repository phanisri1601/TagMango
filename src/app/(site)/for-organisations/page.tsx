import { Band, Btn, Close, Faq, Hero, Lines, Points, Art, Split } from "@/components/site/pg";
import { SITE, meta } from "@/lib/site/facts";

export const metadata = meta(
  "Leadership coaching for organisations | Nitienaa Rao",
  "For leadership teams that are capable and somehow stuck. Burnout in high performers, plateaus and silence in the room, worked on as patterns.",
  "/for-organisations"
);

const OFFERS = [
  { t: "Leadership offsites", d: "One pattern the team shares, worked on together." },
  { t: `In-house ${SITE.programme}`, d: "The six-week cohort, run for your senior leaders only." },
  { t: "Private Mentorship", d: "For individual leaders, paid by the organisation." },
  { t: "Talks", d: "On stalling, the Quiet Ceiling and why good advice doesn't stick." },
];

const FAQ: [string, string][] = [
  ["Do you work with whole teams or individuals?", "Both. A team that shares a pattern is worked on together. Individual leaders can have private mentorship paid for by the organisation."],
  ["How do we start?", "Tell me about the team and the problem, in a few lines. I'll reply within two working days."],
  ["Is it confidential?", "Yes. What an individual says in private mentorship stays private."],
];

export default function Orgs() {
  return (
    <>
      <Hero aside={<Art src="teamWorkshop" ratio="aspect-[4/3]" />} eyebrow="For Organisations" title="The way a team leads begins with the patterns it repeats." sub="I work with leadership teams to explore recurring behaviours that influence decisions, communication and ownership. Together, we identify the right format for your organisation.">
        <Btn href="/apply?for=organisation">Discuss your organisation&apos;s needs</Btn>
      </Hero>
      <Band label="What it looks like" title="Burnout in high performers rarely looks like burnout">
        <Points cols={3} items={[
          { t: "They go quiet", d: "In the meeting that matters." },
          { t: "They say yes to everything", d: "Then deliver less, and resent more." },
          { t: "They quietly stop pushing", d: "Nothing is wrong. Nothing is moving, either." },
        ]} />
      </Band>
      <Band label="For your team" title="What I offer teams" tone="white"><Points items={OFFERS} cols={2} /></Band>
      <Band label="How it starts" title="Three steps, no surprises">
        <Points items={[
          { t: "You send a short brief", d: "The team, the problem, in a few lines." },
          { t: "I send a proposal", d: "In plain words, with a price." },
          { t: "We measure it", d: "A clear before-and-after for the group." },
        ]} />
      </Band>
      <Split image="whiteboardPair" label="What to expect" title="What you can expect" flip tone="paper">
        <Lines items={["A short brief from you", "A proposal in plain words, with a price", "A clear before-and-after measure for the group"]} />
      </Split>
      <Band label="Before you write" title="Questions" tone="white"><Faq items={FAQ} /></Band>
      <Close title="Tell me about the team and the problem, in a few lines." primary={["Discuss your organisation’s needs", "/apply?for=organisation"]} />
    </>
  );
}
