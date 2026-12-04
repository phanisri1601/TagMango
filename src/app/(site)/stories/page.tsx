import { SITE } from "@/lib/site/facts";
import { siteData, siteStories } from "@/lib/site/data";
import { Button, cx } from "@/components/home/primitives";
import { InView, Spot } from "@/components/home/motion";
import { idx } from "@/components/home/stagger";
import { Display, EmptyNote, Em, Heading, Kicker, PageCta, QuoteBlock, ScrollCue } from "@/components/editorial/Editorial";
import StoriesGrid, { type Story } from "@/components/editorial/StoriesGrid";
import Photo from "@/components/home/Photo";

export const metadata = {
  alternates: { canonical: `${SITE.url}/proof` },
  title: "Stories and proof",
  description: "Real, named stories, shared with permission and approved before they appear.",
};

const QUESTIONS = ["What was the situation before you began?", "What changed for you?", "What would you tell someone considering it?"];

/** Only real, named testimonials with permission, approved by the coach. */
export default async function Stories() {
  const { g } = await siteData();
  const rows = g ? await siteStories(g.userId) : [];
  const stories: Story[] = rows
    .map((t) => ({ id: String(t.id), name: String(t.name || "Participant"), answers: ((t.answers as unknown[]) || []).map((a) => String(a || "").trim()), voiceUrl: t.voiceUrl ? String(t.voiceUrl) : undefined, featured: t.featured === true }))
    .filter((s) => s.answers.some(Boolean));
  const featured = stories.find((s) => (s as Story & { featured: boolean }).featured) || stories[0];
  const rest = stories.filter((s) => s !== featured);
  const quotes = stories.filter((s) => s.answers[1]).slice(0, 3);

  return (
    <>
      {/* 1 — Hero: the three questions every story answers */}
      <section aria-labelledby="stories-title" className="relative overflow-hidden bg-paper">
        <div className="ds-container grid gap-14 pb-20 pt-14 lg:min-h-[calc(100vh-var(--header-h))] lg:grid-cols-12 lg:items-center">
          <InView className="lg:col-span-7" threshold={0}>
            <Kicker n="—" className="m-up">Stories</Kicker>
            <Display id="stories-title" className="mt-7 text-ink text-[clamp(32px,4.2vw,54px)] font-semibold leading-[1.04] tracking-[-0.025em]">
              Every learning journey has a <Em className="text-graphite">story.</Em>
            </Display>
            <p className="m-blur mt-8 max-w-[520px] text-[18px] leading-relaxed text-graphite" style={{ ["--m-base" as string]: "600ms" }}>
              In their own words: where participants started, what changed, and what they would tell you. Every story is named, shared with permission and approved before it appears.
            </p>
            <div className="m-up mt-12" style={{ ["--m-base" as string]: "800ms" }}><ScrollCue /></div>
          </InView>

          <InView className="relative lg:col-span-5" threshold={0} step={160} base={300}>
            <div aria-hidden className="absolute -inset-6 rounded-[32px] border border-dashed border-line-strong" />
            <ol className="relative space-y-4">
              {QUESTIONS.map((q, i) => (
                <li key={q} className={cx("m-right", i === 1 && "lg:-ml-14", i === 2 && "lg:ml-8")} style={idx(i)}>
                  <div className="m-float" style={{ ["--float-d" as string]: `${-i * 1.3}s` }}>
                  <Spot tilt={4} className={cx("rounded-[22px] p-6 ds-shadow-lg sm:p-7", i === 1 ? "bg-ink text-white" : "border border-line bg-white")}>
                    <div className="relative z-[1] flex items-start gap-4">
                      <span className={cx("font-serif text-[40px] italic leading-none", i === 1 ? "text-white/40" : "text-ink/25")}>{String(i + 1).padStart(2, "0")}</span>
                      <p className={cx("font-serif text-[22px] font-medium leading-snug sm:text-[26px]", i === 1 ? "text-white" : "text-ink")}>{q}</p>
                    </div>
                  </Spot>
                  </div>
                </li>
              ))}
            </ol>
          </InView>
        </div>
      </section>

      {/* 2 — Featured story */}
      <section aria-labelledby="featured-title" className="bg-ink py-24 text-white sm:py-32">
        <div className="ds-container">
          <Kicker n="01" inverse>Featured story</Kicker>
          <h2 id="featured-title" className="sr-only">Featured story</h2>
          {featured ? (
            <InView className="mt-12 grid gap-12 lg:grid-cols-12" step={140}>
              <div className="lg:col-span-7">
                <p className="m-up font-serif text-[34px] font-medium leading-[1.2] sm:text-[48px] lg:text-[56px]">&ldquo;{featured.answers[1] || featured.answers[0]}&rdquo;</p>
                <div className="m-up mt-10 flex items-center gap-4" style={idx(1)}>
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-[15px] font-semibold text-ink">{featured.name.split(/\s+/).map((p) => p[0]).slice(0, 2).join("")}</span>
                  <div>
                    <p className="text-[17px] font-semibold">{featured.name}</p>
                    <p className="text-[14px] text-white/55">Participant{g?.programme ? `, ${g.programme}` : ""}</p>
                  </div>
                </div>
              </div>
              <dl className="space-y-8 border-t border-white/15 pt-8 lg:col-span-4 lg:col-start-9 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                {featured.answers.map((a, i) =>
                  a ? (
                    <div key={i} className="m-right" style={idx(i + 1)}>
                      <dt className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/45">{QUESTIONS[i]}</dt>
                      <dd className="mt-2 text-[16px] leading-relaxed text-white/80">{a}</dd>
                    </div>
                  ) : null
                )}
                {featured.voiceUrl && <a href={featured.voiceUrl} target="_blank" rel="noopener noreferrer" className="m-underline inline-block text-[15px] font-semibold">Listen to the voice note</a>}
              </dl>
            </InView>
          ) : (
            <InView className="mt-12 grid gap-10 lg:grid-cols-12">
              <p className="m-blur font-serif text-[34px] font-medium italic leading-[1.2] text-white sm:text-[50px] lg:col-span-8">The first featured story will appear here, in the participant&apos;s own words.</p>
              <p className="m-up text-[16px] leading-relaxed text-white/60 lg:col-span-4" style={idx(1)}>We ask participants three short questions after the programme. Only named answers shared with permission, and approved by the coach, are published.</p>
            </InView>
          )}
        </div>
      </section>

      {/* Learner journeys: the arc every story follows */}
      <section aria-labelledby="journeys-title" className="bg-white py-24 sm:py-32">
        <div className="ds-container">
          <Heading kicker="Journeys" id="journeys-title" title={<>Every story has the same <Em className="text-graphite">three chapters</Em></>} lead="Where someone started, what changed over the six weeks, and what they would tell you now." />
          <InView as="ol" className="mt-14 grid gap-5 md:grid-cols-3" step={140}>
            {[
              { k: "journaling" as const, t: "Before", d: "The situation that kept repeating: the same reaction, the same regret, a different day." },
              { k: "groupSession" as const, t: "During", d: "Six weeks of live classes, weekly practice and written feedback, one pattern at a time." },
              { k: "mentorWindow" as const, t: "After", d: "A name for the pattern, a practice that holds, and a retest that shows the change." },
            ].map((x, i) => (
              <li key={x.t} className={cx("m-up group", i === 1 && "md:translate-y-12")} style={idx(i)}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-[24px]">
                  <Photo k={x.k} className="h-full w-full" sizes="(min-width: 768px) 33vw, 100vw" />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                    <p className="font-serif text-[44px] italic leading-none">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-3 font-display text-[28px] font-bold tracking-tight">{x.t}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-white/75">{x.d}</p>
                  </div>
                </div>
              </li>
            ))}
          </InView>
          <p className="mt-20 text-[12px] text-graphite">Illustrative photography. Learner stories below are in learners&apos; own words.</p>
        </div>
      </section>

      {/* Where change shows up: personal growth and career */}
      <section aria-labelledby="where-title" className="bg-paper py-24 sm:py-32">
        <div className="ds-container">
          <Heading kicker="Where change shows up" id="where-title" title={<>At home, and <Em className="text-graphite">at work</Em></>} lead="The same pattern tends to appear in work, family and money. Here is what change can look like in each." />
          <InView className="mt-14 grid gap-5 lg:grid-cols-2" step={160}>
            {[
              { k: "conversation" as const, t: "Personal growth", d: "Saying yes only after checking the question. Letting a lukewarm reply go. Having the conversation instead of rehearsing it." },
              { k: "meetingLaptop" as const, t: "Career", d: "Deciding with less second-guessing, giving and taking feedback more easily, and comparing less with other people's scoreboards." },
            ].map((x, i) => (
              <article key={x.t} className={cx("m-up group grid overflow-hidden rounded-[26px] sm:grid-cols-2", i ? "bg-ink text-white" : "border border-line bg-white")} style={idx(i)}>
                <div className="relative min-h-[260px]"><Photo k={x.k} className="!absolute inset-0" sizes="(min-width: 1024px) 25vw, 50vw" /></div>
                <div className="flex flex-col justify-end p-8">
                  <h3 className="font-display text-[28px] font-bold tracking-tight">{x.t}</h3>
                  <p className={cx("mt-3 text-[15.5px] leading-relaxed", i ? "text-white/70" : "text-graphite")}>{x.d}</p>
                </div>
              </article>
            ))}
          </InView>
        </div>
      </section>

      {/* 3/4/8 — Stories grid with load more */}
      <section aria-labelledby="all-title" className="bg-paper py-24 sm:py-32">
        <div className="ds-container">
          <Heading n="02" kicker="All stories" id="all-title" title={<>Participants, <Em className="text-graphite">in their own words</Em></>} />
          <div className="mt-14">
            {rest.length ? (
              <StoriesGrid stories={rest} />
            ) : (
              <EmptyNote title={stories.length ? "More stories are on their way." : "Stories from participants will appear here once they are approved."} text="No made-up quotes and no anonymous numbers. A participant can ask for a story to be removed at any time." action={<Button href="/programme" variant="secondary" arrow>See the programme</Button>} />
            )}
          </div>
        </div>
      </section>

      {/* 5 — Oversized learner quotes */}
      {quotes.length > 0 && (
        <section aria-label="Participant quotes" className="bg-white py-24 sm:py-32">
          <div className="ds-container space-y-24">
            {quotes.map((q, i) => (
              <QuoteBlock key={q.id} quote={q.answers[1]} by={q.name} role="What changed for them" className={cx("max-w-4xl", i % 2 === 1 && "ml-auto text-right [&_figcaption]:justify-end")} />
            ))}
          </div>
        </section>
      )}

      {/* 6 — How stories are collected (outcomes shown only through real stories) */}
      <section aria-labelledby="proof-title" className="bg-white py-24 sm:py-32">
        <div className="ds-container grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Heading n="03" kicker="Why proof matters" id="proof-title" title={<>We only show <Em className="text-graphite">real, named</Em> stories</>} lead="Every story here is from a participant who gave permission, and the coach approves each one before it appears." />
          </div>
          <InView as="ol" className="grid gap-4 sm:grid-cols-3 lg:col-span-7" step={120}>
            {[
              { t: "Asked after the programme", d: "Three short questions, in writing or a voice-note link, with a tick to say we may use the answer." },
              { t: "Named and approved", d: "No made-up quotes and no anonymous numbers." },
              { t: "Your choice", d: "A participant can ask for a story to be removed at any time." },
            ].map((x, i) => (
              <li key={x.t} className={cx("m-up flex flex-col rounded-[22px] p-7", i === 1 ? "bg-ink text-white sm:translate-y-10" : "border border-line bg-paper")} style={idx(i)}>
                <span className={cx("font-serif text-[48px] italic leading-none", i === 1 ? "text-white/30" : "text-ink/20")}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-10 font-display text-[20px] font-semibold tracking-tight">{x.t}</h3>
                <p className={cx("mt-2 text-[15px] leading-relaxed", i === 1 ? "text-white/65" : "text-graphite")}>{x.d}</p>
              </li>
            ))}
          </InView>
        </div>
      </section>

      {/* 7 — Share your story */}
      <PageCta kicker="Share your story" title={<>Write the <Em className="text-mist">next</Em> story.</>} text="Finished the programme? Tell us how it went. Starting out? It begins with a five-minute check." primary={["Tell us your story", "/contact"]} secondary={["Get the free resource", "/free-resource"]} />
    </>
  );
}
