import { SITE } from "@/lib/site/facts";
import Link from "next/link";
import { allCourses } from "@/lib/courses/data";
import { CATEGORY_LIST, coursesIn } from "@/lib/courses/catalog";
import { PATHS } from "@/lib/home/content";
import Photo from "@/components/home/Photo";
import Icon from "@/components/home/icon";
import { ArrowRight, cx } from "@/components/home/primitives";
import { InView } from "@/components/home/motion";
import { idx } from "@/components/home/stagger";
import { Display, Em, Heading, Kicker, PageCta } from "@/components/editorial/Editorial";
import CourseCard from "@/components/courses/CourseCard";
import CourseExplorer from "@/components/courses/CourseExplorer";

export const metadata = {
  alternates: { canonical: `${SITE.url}/programmes` },
  title: "Explore programmes",
  description: "Browse expert-led programmes, free live masterclasses and guides. Search and filter by category, level and format.",
};

export default async function Programmes({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const courses = await allCourses();
  const featured = courses.find((c) => c.featured && !c.sample) || courses[0];
  const hasSamples = courses.some((c) => c.sample);

  return (
    <>
      {/* Hero: copy + photo collage */}
      <section aria-labelledby="courses-title" className="relative overflow-hidden bg-paper">
        <div className="ds-container grid gap-12 pb-16 pt-12 lg:grid-cols-12 lg:items-center lg:pb-20">
          <InView className="lg:col-span-6" threshold={0}>
            <Kicker n="—" className="m-up">Explore programmes</Kicker>
            <Display id="courses-title" className="mt-7 text-ink text-[clamp(32px,4.2vw,54px)] font-semibold leading-[1.04] tracking-[-0.025em]">
              Find the programme that <Em className="text-graphite">moves you</Em> forward.
            </Display>
            <p className="m-blur mt-7 max-w-[500px] text-[18px] leading-relaxed text-graphite" style={{ ["--m-base" as string]: "550ms" }}>
              Expert-led programmes, free live masterclasses and guides. Search, filter, and start with what fits where you are now.
            </p>
            <InView as="ul" className="mt-9 flex flex-wrap gap-2" base={700} step={60}>
              {CATEGORY_LIST.filter((c) => coursesIn(c.key, courses).length).map((c, i) => (
                <li key={c.key} className="m-up" style={idx(i)}>
                  <Link href={`/courses?category=${c.key}#all`} className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white px-4 py-2 text-[14px] font-semibold text-ink transition hover:border-ink hover:bg-ink hover:text-white">
                    <Icon name={c.icon} className="h-4 w-4" />{c.title}
                  </Link>
                </li>
              ))}
            </InView>
          </InView>
          <InView aria-hidden className="relative h-[420px] lg:col-span-6 lg:h-[520px]" threshold={0} base={200} step={140}>
            <div className="m-scale absolute left-0 top-0 h-[62%] w-[58%] overflow-hidden rounded-[24px] ds-shadow-lg"><Photo k="studyTogether" alt="" className="h-full w-full" sizes="30vw" priority /></div>
            <div className="m-scale absolute right-0 top-[10%] h-[46%] w-[38%] overflow-hidden rounded-[24px] ds-shadow-lg" style={idx(1)}><Photo k="onlineStudent" alt="" className="h-full w-full" sizes="20vw" /></div>
            <div className="m-scale absolute bottom-0 left-[22%] h-[44%] w-[52%] overflow-hidden rounded-[24px] ds-shadow-lg" style={idx(2)}><Photo k="facilitator" alt="" className="h-full w-full" sizes="28vw" /></div>
            <div className="m-up absolute bottom-[8%] right-0 rounded-2xl border border-line bg-white px-5 py-4 ds-shadow-lg" style={idx(3)}>
              <p className="font-display text-[28px] font-bold leading-none text-ink">{courses.filter((c) => !c.sample).length}</p>
              <p className="mt-1 text-[12.5px] text-graphite">live {courses.filter((c) => !c.sample).length === 1 ? "offering" : "offerings"} today</p>
            </div>
          </InView>
        </div>
      </section>

      {hasSamples && (
        <div className="border-y border-[#e8d77a] bg-[#fff8d6]">
          <p className="ds-container py-3 text-[13.5px] text-[#5a4a00]">
            <strong>Development preview:</strong> courses marked <em>Sample</em> are placeholders to test the layout. They are hidden in production. Replace them in <code className="rounded bg-white/70 px-1">src/lib/courses/catalog.ts</code>.
          </p>
        </div>
      )}

      {/* Featured */}
      <section aria-labelledby="featured-course" className="bg-white py-20 sm:py-24">
        <div className="ds-container">
          <Kicker n="01" className="mb-8">Featured programme</Kicker>
          <h2 id="featured-course" className="sr-only">Featured programme</h2>
          <InView><div className="m-scale"><CourseCard c={featured} variant="feature" /></div></InView>
        </div>
      </section>

      {/* All courses with search and filters */}
      <section id="all" aria-labelledby="all-courses" className="scroll-mt-20 bg-paper py-20 sm:py-24">
        <div className="ds-container">
          <Heading n="02" kicker="All programmes" id="all-courses" title={<>Search, filter, <Em className="text-graphite">begin</Em></>} className="mb-10" />
          <CourseExplorer courses={courses} initialCategory={category} />
        </div>
      </section>

      {/* Categories with imagery */}
      <section aria-labelledby="cat-title" className="bg-white py-20 sm:py-28">
        <div className="ds-container">
          <Heading n="03" kicker="Browse by category" id="cat-title" title={<>Learning <Em className="text-graphite">categories</Em></>} />
          <InView as="ul" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" step={80}>
            {CATEGORY_LIST.map((c, i) => {
              const n = coursesIn(c.key, courses).length;
              return (
                <li key={c.key} className={cx("m-up", i === 0 && "lg:col-span-2 lg:row-span-2")} style={idx(i)}>
                  <Link href={`/courses?category=${c.key}#all`} className="group relative flex h-full min-h-[220px] flex-col justify-end overflow-hidden rounded-[22px] p-6 text-white">
                    <Photo k={c.image} alt="" className="!absolute inset-0" sizes={i === 0 ? "50vw" : "25vw"} />
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />
                    <span className="relative flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-white/70"><Icon name={c.icon} className="h-4 w-4" />{n ? `${n} ${n === 1 ? "programme" : "programmes"}` : "Coming soon"}</span>
                    <span className={cx("relative mt-2 font-display font-bold tracking-tight", i === 0 ? "text-[32px]" : "text-[21px]")}>{c.title}</span>
                    {i === 0 && <span className="relative mt-2 max-w-sm text-[15px] text-white/75">{c.desc}</span>}
                    <ArrowRight className="relative mt-3 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </li>
              );
            })}
          </InView>
        </div>
      </section>

      {/* Learning paths */}
      <section aria-labelledby="paths-title" className="bg-ink py-20 text-white sm:py-28">
        <div className="ds-container">
          <Heading n="04" inverse kicker="Programmes" id="paths-title" title={<>Structured journeys with a <Em className="text-mist">clear destination</Em></>} />
          <InView as="ol" className="mt-12 divide-y divide-white/10 border-y border-white/10" step={80}>
            {PATHS.map((p, i) => (
              <li key={p.title} className="m-up" style={idx(i)}>
                <Link href={p.href} className="group grid items-center gap-4 py-7 sm:grid-cols-[80px_1fr_auto]">
                  <span className="font-serif text-[34px] italic text-white/35">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-display text-[26px] font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-1 sm:text-[32px]">{p.title}</span>
                    <span className="mt-1 block max-w-2xl text-[15px] text-white/60">{p.desc}</span>
                  </span>
                  <span className={cx("inline-flex items-center gap-2 justify-self-start rounded-full px-4 py-2 text-[13px] font-semibold sm:justify-self-end", p.status === "open" ? "bg-white text-ink" : "border border-white/25 text-white/80")}>
                    {p.status === "open" ? "Enrolling" : "Register interest"} <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </li>
            ))}
          </InView>
        </div>
      </section>

      <PageCta kicker="Not sure where to start?" title={<>Start <Em className="text-mist">free.</Em></>} text="Join a free live masterclass or get the starter guide, then decide on a programme." primary={["See free events", "/events"]} secondary={["Get the free guide", "/free-resource"]} />
    </>
  );
}
