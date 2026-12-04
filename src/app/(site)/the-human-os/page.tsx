import { Band, Btn, Close, DirectAnswer, Facts, Faq, Hero, Lines, Points, AlsoOn, Art, Split, Strip } from "@/components/site/pg";
import JsonLd from "@/components/site/JsonLd";
import { COHORT, PRICE, SITE, meta } from "@/lib/site/facts";

export const metadata = meta(
  "THE HUMAN OS™: six-week leadership cohort | Nitienaa Rao",
  "Feeling stuck in a senior role? THE HUMAN OS™ is a six-week leadership cohort, 20 to 25 seats, by application. ₹75,000 + GST.",
  "/the-human-os"
);

const WEEKS = [
  { t: "See the pattern.", d: "Where it shows up, and how often." },
  { t: "Trace where it starts.", d: "The moment before the moment." },
  { t: "What it protects.", d: "Every pattern is doing a job. Find out which." },
  { t: "The pause.", d: "The small gap where a different choice becomes possible." },
  { t: "Practise with others.", d: "Try the new response in a room that won't flinch." },
  { t: "Hold the change.", d: "Make it last past week six." },
];

const FAQ: [string, string][] = [
  ["What does THE HUMAN OS™ cost?", `${PRICE.text.replace(" + GST", "")} plus 18% GST. No add-ons.`],
  ["Why apply? Can't I just pay?", "Because the room only works if everyone in it is ready. Applying is free and I read every one."],
  ["How much time does it take?", "About four hours a week: one live session, plus practice in your real week."],
  ["What if I miss a session?", "There's a replay. Miss two and I'll check in, nicely."],
  ["Is this therapy?", "No. It's coaching. If you need therapy, I'll say so."],
  ["Refunds?", "Refund terms are set out in plain words on the Terms and Refunds page."],
];

export default function HumanOS() {
  const seats = COHORT.seatsLeft ? `${COHORT.seatsLeft} of ${COHORT.seats}` : "";
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Course", name: SITE.programme, description: "A six-week live leadership cohort for senior professionals stuck in a pattern.", provider: { "@type": "Person", name: SITE.name, url: SITE.url }, offers: { "@type": "Offer", price: PRICE.inr, priceCurrency: "INR", url: `${SITE.url}/the-human-os` } }} />
      <Hero
        eyebrow="Six weeks · 20 to 25 seats · By application"
        title={<span className="whitespace-nowrap [font-size:min(1em,8.4vw)]">{SITE.programme}</span>}
        sub="A six-week leadership cohort for people who are good at their jobs and feeling stuck in a senior role anyway. Find the one pattern running your week, give it a name, and change what happens next."
        aside={<div className="space-y-6"><Art src="facilitator" ratio="aspect-[16/10]" /><Facts rows={[["Price", PRICE.text], ["Next cohort", COHORT.start], ["Seats left", seats], ["Applications close", COHORT.applyBy]]} /></div>}
      >
        <Btn href="/apply?for=human-os">Apply for a seat</Btn>
      </Hero>
      <DirectAnswer>{SITE.programme} is a six-week live leadership cohort run by {SITE.name}, a {SITE.title}. Each cohort has 20 to 25 seats and costs {PRICE.text}. Participants identify one recurring behaviour pattern, name it, and practise a new response weekly with written feedback.</DirectAnswer>
      <Band tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <div><h2 className="font-display text-[clamp(20px,1.9vw,24px)] font-semibold leading-[1.15] tracking-[-0.015em]">This is for you if</h2><Lines items={["You're good at your job and still keep doing the thing you said you'd stop.", "You can give about four hours a week for six weeks.", "You'd rather have a method and honest feedback than another pep talk."]} /></div>
          <div><h2 className="font-display text-[clamp(20px,1.9vw,24px)] font-semibold leading-[1.15] tracking-[-0.015em]">This isn&apos;t for you if</h2><Lines items={["You're in crisis or need clinical care. I'll point you to better help.", "You want someone to tell you you're fine. You probably are. That's not the point."]} /></div>
        </div>
      </Band>
      <Strip words={["Spot it", "Name it", "Change it"]} />
      <Band label="Week by week" title="The six weeks"><Points items={WEEKS} cols={2} /></Band>
      <Split image="groupSession" label="At the end" title="What you leave with" flip>
        <Lines items={["Your main pattern, named and mapped", "One new response, practised until it holds", "Written feedback from me on your weekly work", "A before-and-after Pattern Check score"]} />
      </Split>
      <Band tone="paper" label="Before you apply" title="Questions people ask before applying"><Faq items={FAQ} /></Band>
      <Close title={COHORT.seatsLeft ? `${COHORT.seatsLeft} seats left${COHORT.start ? ` for the ${COHORT.start} cohort` : ""}.` : "Ready when you are."} primary={["Apply for a seat", "/apply?for=human-os"]} secondary={["Get the Pattern Check", "/pattern-check"]} />
      <AlsoOn href="/programme" label="Open the full programme page" text="The detailed programme page, with enrolment, is here." />
    </>
  );
}
