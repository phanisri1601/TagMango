import { Band, Btn, Close, DirectAnswer, Facts, Faq, Hero, Lines, Points, AlsoOn, Art, Split, Strip } from "@/components/site/pg";
import JsonLd from "@/components/site/JsonLd";
import { COHORT, PRICE, SITE, meta } from "@/lib/site/facts";

export const metadata = meta(
  "THE HUMAN OS™: six-week leadership cohort | Nitienaa Rao",
  "Feeling stuck in a senior role? THE HUMAN OS™ is a six-week leadership cohort, 20 to 25 seats, by application. ₹75,000 + GST.",
  "/the-human-os"
);

const WEEKS = [
  { t: "Recognise the pattern.", d: "Where it shows up, and how often." },
  { t: "Trace the trigger.", d: "The moment before the moment." },
  { t: "Understand its purpose.", d: "Every pattern is doing a job. We find out which." },
  { t: "Create space for a choice.", d: "The small gap where a different response becomes possible." },
  { t: "Practise with others.", d: "Try the new response in a room that won't flinch." },
  { t: "Carry the change forward.", d: "Make it last past week six." },
];

const FAQ: [string, string][] = [
  ["Why apply?", "I want to understand whether the programme fits your needs. Applying is free."],
  ["What does THE HUMAN OS™ cost?", `${PRICE.text.replace(" + GST", "")} plus 18% GST.`],
  ["How much time does it take?", "About four hours a week: one live session, plus practice in your real week."],
  ["What if I miss a session?", "A replay is available, subject to programme access terms."],
  ["Is this therapy?", "No, this is coaching."],
  ["What about refunds?", "Please read the approved refund policy."],
];

export default function HumanOS() {
  const seats = COHORT.seatsLeft ? `${COHORT.seatsLeft} of ${COHORT.seats}` : "";
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Course", name: SITE.programme, description: "A six-week live leadership cohort for senior professionals stuck in a pattern.", provider: { "@type": "Person", name: SITE.name, url: SITE.url }, offers: { "@type": "Offer", price: PRICE.inr, priceCurrency: "INR", url: `${SITE.url}/the-human-os` } }} />
      <Hero
        eyebrow={`${SITE.programme} · Six weeks · 20 to 25 seats`}
        title="Change the response, not who you are."
        sub="I designed THE HUMAN OS™ as a six-week live leadership cohort for capable professionals who feel caught in recurring patterns. We work on one pattern at a time, using reflection, practice and written feedback."
        aside={<div className="space-y-6"><Art src="facilitator" ratio="aspect-[16/10]" /><Facts rows={[["Price", PRICE.text], ["Next cohort", COHORT.start], ["Seats left", seats], ["Applications close", COHORT.applyBy]]} /></div>}
      >
        <Btn href="/apply?for=human-os">Apply for {SITE.programme}</Btn>
      </Hero>
      <DirectAnswer>{SITE.programme} is my six-week live leadership cohort. Each cohort has 20 to 25 seats and costs {PRICE.text}. You identify one recurring behaviour pattern, name it, and practise a new response each week with written feedback.</DirectAnswer>
      <Band tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <div><h2 className="font-display text-[clamp(20px,1.9vw,24px)] font-semibold leading-[1.15] tracking-[-0.015em]">This is for you if</h2><Lines items={["You're good at your job and still keep doing the thing you said you'd stop.", "You can give about four hours a week for six weeks.", "You'd rather have a method and honest feedback than another pep talk."]} /></div>
          <div><h2 className="font-display text-[clamp(20px,1.9vw,24px)] font-semibold leading-[1.15] tracking-[-0.015em]">This isn&apos;t for you if</h2><Lines items={["You're in crisis or need clinical care. I'll point you to better help.", "You want someone to tell you you're fine. You probably are. That's not the point."]} /></div>
        </div>
      </Band>
      <Strip words={["Spot it", "Name it", "Change it"]} />
      <Band label="Week by week" title="The six-week journey"><Points items={WEEKS} cols={2} /></Band>
      <Band label="Programme framework" title="Five moves: notice, name, map, change, hold" tone="white">
        <Points cols={3} items={[
          { t: "Notice", d: "Spot the situation where you keep reacting the same way." },
          { t: "Name", d: "Give the pattern a plain name, without blame." },
          { t: "Map", d: "Trace when it starts, what it protects and what it costs." },
          { t: "Change", d: "Practise a different response and read my feedback." },
          { t: "Hold", d: "Check what has shifted and agree a clear next step." },
        ]} />
      </Band>
      <Split image="groupSession" label="At the end" title="What you leave with" flip>
        <Lines items={["Your main pattern, named and mapped", "One new response, practised until it holds", "Written feedback from me on your weekly work", "A before-and-after Pattern Check score"]} />
      </Split>
      <Band tone="paper" label="Before you apply" title="Questions people ask before applying"><Faq items={FAQ} /></Band>
      <Close title={COHORT.seatsLeft ? `${COHORT.seatsLeft} seats left${COHORT.start ? ` for the ${COHORT.start} cohort` : ""}.` : "Ready when you are."} primary={[`Apply for ${SITE.programme}`, "/apply?for=human-os"]} secondary={["Get The Pattern Check", "/pattern-check"]} />
      <AlsoOn href="/programme" label="Open the full programme page" text="The detailed programme page, with enrolment, is here." />
    </>
  );
}
