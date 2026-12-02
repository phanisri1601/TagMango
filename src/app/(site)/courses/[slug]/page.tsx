import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { STATIC_COURSES, categoryOf, coursesIn } from "@/lib/courses/catalog";
import Photo from "@/components/home/Photo";
import { Button, ChevronLeft, Clock, Signal } from "@/components/home/primitives";
import { InView } from "@/components/home/motion";
import { idx } from "@/components/home/stagger";
import { Display, Kicker, PageCta } from "@/components/editorial/Editorial";
import CourseCard from "@/components/courses/CourseCard";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = STATIC_COURSES.find((x) => x.slug === slug);
  return { title: c ? c.title : "Programme", robots: c?.sample ? { index: false } : undefined };
}

/**
 * Course detail. Real courses already have their own pages, so they redirect there; sample courses
 * (development only) render here, clearly labelled.
 */
export default async function CourseDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = STATIC_COURSES.find((x) => x.slug === slug);
  if (!c) notFound();
  if (!c.sample) redirect(c.href);
  const cat = categoryOf(c.category);
  const related = coursesIn(c.category).filter((x) => x.slug !== c.slug).slice(0, 3);

  return (
    <>
      <div className="border-b border-[#e8d77a] bg-[#fff8d6]">
        <p className="ds-container py-3 text-[13.5px] text-[#5a4a00]"><strong>Sample programme.</strong> This page is a development placeholder, not a real programme, and is hidden in production.</p>
      </div>
      <section aria-labelledby="course-title" className="bg-paper">
        <div className="ds-container grid gap-12 pb-16 pt-10 lg:grid-cols-12 lg:items-center">
          <InView className="lg:col-span-6" threshold={0}>
            <Link href="/courses" className="m-up group inline-flex items-center gap-2 text-[14px] font-semibold text-ink"><ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> All courses</Link>
            <Kicker className="m-up mt-10">{cat.title}</Kicker>
            <Display id="course-title" className="mt-6 text-ink text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">{c.title}</Display>
            <p className="m-blur mt-6 max-w-lg text-[18px] leading-relaxed text-graphite" style={{ ["--m-base" as string]: "500ms" }}>{c.desc}</p>
            <div className="m-up mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-graphite" style={{ ["--m-base" as string]: "650ms" }}>
              {c.duration && <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4" />{c.duration}</span>}
              <span className="inline-flex items-center gap-2"><Signal className="h-4 w-4" />{c.level}</span>
              <span>{c.format}</span>
            </div>
            <div className="m-up mt-10 flex flex-wrap gap-3" style={{ ["--m-base" as string]: "750ms" }}>
              <Button href="/apply" arrow>Register interest</Button>
              <Button href="/courses" variant="secondary">Browse courses</Button>
            </div>
          </InView>
          <div className="lg:col-span-6">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-[28px] ds-shadow-lg"><Photo k={c.image} className="h-full w-full" priority /></div>
          </div>
        </div>
      </section>
      {c.outcomes && (
        <section className="bg-white py-20">
          <div className="ds-container">
            <Kicker>What you would learn (placeholder)</Kicker>
            <InView as="ul" className="mt-8 grid gap-4 sm:grid-cols-2" step={80}>
              {c.outcomes.map((o, i) => <li key={o} className="m-up rounded-2xl border border-line bg-paper p-6 text-[16px] text-ink" style={idx(i)}>{o}</li>)}
            </InView>
          </div>
        </section>
      )}
      {related.length > 0 && (
        <section className="bg-paper py-20">
          <div className="ds-container">
            <Kicker>More in {cat.title}</Kicker>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <li key={r.slug}><CourseCard c={r} /></li>)}</ul>
          </div>
        </section>
      )}
      <PageCta title="Start with what's live today." primary={["See the programme", "/programme"]} secondary={["Free events", "/events"]} />
    </>
  );
}
