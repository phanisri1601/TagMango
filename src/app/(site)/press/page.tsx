import { CREDENTIALS, SITE, meta } from "@/lib/site/facts";
import { Button, Card, H1, Label, Section, serif } from "@/components/site/ui";
import { siteData } from "@/lib/site/data";

import { Head, Cards, Checks, CtaBand } from "@/components/site/blocks";

export const metadata = meta("Press and media | Nitienaa Rao, Identity and Leadership Coach", "Bio, photos and talk topics for journalists, podcasts and event organisers. Nitienaa Rao, Transformational Identity and Leadership Coach.", "/press");

export default async function Press() {
  const { g } = await siteData();
  const coach = g?.coachName || "Nitienaa Rao";
  return (
    <>
    <Section>
      <Label>Press and media</Label>
      <H1 className="mt-4">Conversations that go beyond the surface</H1>
      <p className="mt-6 max-w-2xl text-[18px] font-light leading-relaxed text-[#5c5a55]">I welcome opportunities to speak about leadership, identity, behavioural patterns and high performance. For interviews, speaking engagements and media enquiries, please share your brief.</p>
      <div className="mt-7 flex flex-wrap gap-3"><Button href="/contact?topic=speaking">Enquire about speaking</Button><Button href="/contact?topic=media" variant="outline">Request media kit</Button></div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        <Card strong><h2 className="text-[clamp(20px,1.9vw,24px)] font-semibold leading-[1.15] tracking-[-0.015em]" style={serif}>Short bio</h2><p className="mt-3 text-[16px] font-light leading-relaxed text-[#5c5a55]">{coach} is a {SITE.title} with more than {SITE.years} years of experience in {SITE.background}. She works with capable senior professionals who are stuck in a pattern they can see but can&apos;t stop. Her six-week leadership cohort, {g?.programme || SITE.programme}, runs by application.</p></Card>
        <Card strong><h2 className="text-[clamp(20px,1.9vw,24px)] font-semibold leading-[1.15] tracking-[-0.015em]" style={serif}>For interviews and speaking</h2><p className="mt-3 text-[16px] font-light leading-relaxed text-[#5c5a55]">Podcasts, articles, panels and talks are welcome. Use the contact page with a short note about the format and audience.</p><div className="mt-5"><Button href="/contact">Contact</Button></div></Card>
      </div>
    </Section>
      <Section><Head label="Topics" title="What I can talk about" /><Checks items={["Why the same situation keeps repeating", "Patterns at work: saying yes, staying silent, chasing approval", "Why good advice does not stick", "Coaching versus therapy, and where the line is", "Building a pause between trigger and response", "Designing a short, practical coaching programme"]} /></Section>
      <Section><Head label="Facts" title="At a glance" /><Cards cols={4} items={[{ t: "Programme", d: "THE HUMAN OS™" }, { t: "Length", d: "Six weeks" }, { t: "Format", d: "Live classes, lessons, assignments" }, { t: "Free entry points", d: "Pattern Check and live masterclass" }]} /></Section>
      <Section>
        <Head label="Long bio" title="Speaker biography" />
        <p className="mt-6 max-w-3xl text-[17px] font-light leading-relaxed text-[#5c5a55]">{coach} is a {SITE.title}. She has spent more than {SITE.years} years in {SITE.background}, in rooms where senior people make big decisions, and has watched the most capable of them stall. Rarely for lack of skill. Usually because of a response they had run for so long they no longer saw it. Her work sits where behavioural psychology, leadership and high performance meet. She studied at {[...new Set(CREDENTIALS.map((c) => c.place))].join(", ")}, and works with clients in India, the Gulf and beyond.</p>
      </Section>
      <Section>
        <Head label="Press kit" title="Downloads" />
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="/nitienaa-rao.webp" download className="inline-flex rounded-full border border-[#141413] px-6 py-3 text-[14px] transition hover:bg-[#141413] hover:text-white">Portrait (black and white)</a>
          <a href="/NR%20-%20Logo%20(2)-Photoroom.png" download className="inline-flex rounded-full border border-[#141413] px-6 py-3 text-[14px] transition hover:bg-[#141413] hover:text-white">Logo (PNG)</a>
        </div>
        {SITE.pressEmail && <p className="mt-6 text-[15px] text-[#5c5a55]">Need something else? Write to <a className="underline" href={`mailto:${SITE.pressEmail}`}>{SITE.pressEmail}</a>.</p>}
      </Section>
      <CtaBand title="Working on a story?" text="Send a short note about the format and the audience." primary={["Contact", "/contact"]} />
    </>
  );
}
