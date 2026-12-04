import "server-only";
import { store } from "../db";
import { siteData, siteMasterclasses, sitePosts, siteStories } from "../site/data";
import { readingMinutes } from "../site/blog";
import { isExample } from "../site/facts";
import { MENTOR } from "./content";

export type HomeCourse = {
  id: string;
  title: string;
  desc: string;
  href: string;
  instructor: string;
  duration: string;
  level: string;
  format: string;
  price?: string;
  image?: string;
  badge?: string;
};

export type HomeStory = { id: string; name: string; role?: string; text: string; quote?: string; highlight?: string; photo?: string; rating?: number };
export type HomeStat = { value: string; label: string };
export type HomeEvent = { id: string; title: string; startsAt: string; duration?: number; seats?: number; href?: string };
export type HomePost = { slug: string; title: string; excerpt: string; date: string; image?: string; minutes: number };

const s = (v: unknown) => (v == null ? "" : String(v)).trim();
const inr = (n: number) => (n ? `₹${n.toLocaleString("en-IN")}` : "Free");

/** Everything the homepage shows that depends on real data. Any failure falls back to the static, verified content. */
export async function homeData(): Promise<{ courses: HomeCourse[]; stories: HomeStory[]; stats: HomeStat[]; programme: string; events: HomeEvent[]; posts: HomePost[]; samplePosts: boolean }> {
  const coach = MENTOR.name;
  let programme = "THE HUMAN OS™";
  const courses: HomeCourse[] = [];
  let stories: HomeStory[] = [];
  const stats: HomeStat[] = [];
  let events: HomeEvent[] = [];
  let posts: HomePost[] = [];
  let samplePosts = false;

  try {
    const { g, mango } = await siteData();
    if (g?.programme) programme = g.programme;
    const owner = g?.userId;
    const instructor = s(g?.coachName) || coach;

    // 1. The flagship programme, exactly as entered on its mango in the dashboard.
    const price = mango ? (mango.type === "Free" ? 0 : Number(mango.discountPrice || mango.price || 0)) : null;
    courses.push({
      id: "programme",
      title: mango && !isExample(mango.title) ? s(mango.title) : programme,
      desc: mango?.description ? s(mango.description).split("\n")[0].slice(0, 160) : "A six-week programme to see the pattern that runs your choices and build a different response.",
      href: "/programme",
      instructor,
      duration: "6 weeks",
      level: "All levels",
      format: "Live cohort",
      price: price === null ? undefined : inr(price),
      badge: "Flagship programme",
    });

    const postData = await sitePosts(owner);
    samplePosts = postData.sample;
    posts = postData.posts.slice(0, 3).map((p) => ({ slug: p.slug, title: p.title, excerpt: p.excerpt, date: p.date, image: p.image, minutes: readingMinutes(p.body) }));

    if (owner) {
      events = (await siteMasterclasses(owner)).slice(0, 3).map((m) => ({ id: s(m.id), title: s(m.title), startsAt: s(m.startsAt), duration: Number(m.duration) || undefined, seats: Number(m.seats) || undefined, href: g?.slug ? `/m/${g.slug}` : undefined }));
      const [rows, approved, learners, certs, lessons] = await Promise.all([
        store.find("courses", [["userId", owner]]),
        siteStories(owner),
        store.count("enrolments", [["userId", owner]]),
        store.count("certIssues", [["userId", owner]]),
        store.count("lessons", [["userId", owner]]),
      ]);
      // 2. Published self-paced courses.
      const published = rows.filter((c) => c.published);
      for (const c of published.slice(0, 5)) {
        const chapters = ((c.sections as { chapters?: unknown[] }[]) || []).reduce((n, sec) => n + (sec.chapters?.length || 0), 0);
        courses.push({
          id: s(c.id),
          title: s(c.title) || "Untitled course",
          desc: s(c.description || c.subtitle).slice(0, 160),
          href: "/learn",
          instructor,
          duration: chapters ? `${chapters} lesson${chapters === 1 ? "" : "s"}` : "Self-paced",
          level: s(c.level) || "All levels",
          format: "Self-paced",
          image: s(c.cover || c.thumbnail || c.image) || undefined,
        });
      }
      stories = approved.slice(0, 6).map((t) => ({
        id: s(t.id),
        name: s(t.name) || "Learner",
        role: s(t.role || t.title) || undefined,
        // testimonials store the learner's written answers; the first is the headline quote
        text: ((t.answers as unknown[]) || []).map(s).filter(Boolean).slice(0, 2).join(" ") || s(t.text || t.quote),
        // the card shows the first answer as the quote and the second one in bold
        quote: ((t.answers as unknown[]) || []).map(s).filter(Boolean)[0],
        highlight: ((t.answers as unknown[]) || []).map(s).filter(Boolean)[1],
        photo: s(t.photo || t.image) || undefined,
        rating: Number(t.rating) || undefined,
      })).filter((t) => t.text);

      const totalCourses = published.length + (mango ? 1 : 0);
      if (learners > 0) stats.push({ value: learners.toLocaleString("en-IN"), label: "Learners enrolled" });
      if (totalCourses > 0) stats.push({ value: String(totalCourses), label: totalCourses === 1 ? "Programme available" : "Courses & programmes" });
      if (lessons > 0) stats.push({ value: lessons.toLocaleString("en-IN"), label: "Lessons published" });
      if (certs > 0) stats.push({ value: certs.toLocaleString("en-IN"), label: "Certificates issued" });
    }
  } catch (e) {
    console.error("[home] data unavailable, using static content", (e as Error).message);
    if (!courses.length) courses.push({ id: "programme", title: programme, desc: "A six-week programme to see the pattern that runs your choices and build a different response.", href: "/programme", instructor: coach, duration: "6 weeks", level: "All levels", format: "Live cohort", badge: "Flagship programme" });
  }

  // Free ways in that exist on the site today.
  courses.push(
    { id: "masterclass", title: "Free live masterclass", desc: "A live session to understand the method, ask questions and decide whether the programme fits.", href: "/events", instructor: coach, duration: "Live session", level: "Beginner", format: "Live online", price: "Free", badge: "Start here" },
    { id: "resource", title: "The free starter guide", desc: "A short guide sent to your inbox, with a first exercise you can try today.", href: "/free-resource", instructor: coach, duration: "Self-paced", level: "Beginner", format: "Guide", price: "Free" }
  );

  return { courses, stories, stats, programme, events, posts, samplePosts };
}
