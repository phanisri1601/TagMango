import "server-only";
import { store } from "../db";
import { siteGrowth } from "../site/data";
import { isExample } from "../site/facts";
import { CATEGORY_LIST, STATIC_COURSES, type CategoryKey, type Course, type Level } from "./catalog";

const LEVELS: Level[] = ["Beginner", "Intermediate", "Advanced", "All levels"];

/** Catalogue plus the site owner's published self-paced courses from the dashboard. Never throws. */
export async function allCourses(): Promise<Course[]> {
  try {
    const g = await siteGrowth();
    if (!g) return STATIC_COURSES;
    const rows = (await store.find("courses", [["userId", g.userId]])).filter((c) => c.published && !isExample(c.title));
    const coach = String(g.coachName || "Nitienaa Rao");
    const db: Course[] = rows.map((c) => {
      const chapters = ((c.sections as { chapters?: unknown[] }[]) || []).reduce((n, s) => n + (s.chapters?.length || 0), 0);
      const cat = CATEGORY_LIST.find((k) => k.key === c.category || k.title === c.category)?.key as CategoryKey | undefined;
      return {
        slug: `course-${c.id}`,
        title: String(c.title || "Untitled course"),
        desc: String(c.description || c.subtitle || "").slice(0, 200),
        category: cat || "personal",
        level: (LEVELS.includes(c.level as Level) ? c.level : "All levels") as Level,
        format: "Self-paced",
        duration: chapters ? `${chapters} lesson${chapters === 1 ? "" : "s"}` : undefined,
        instructor: coach,
        href: "/learn",
        image: "laptopLearner",
        imageUrl: String(c.cover || c.thumbnail || c.image || "") || undefined,
        isNew: Date.now() - new Date(String(c.createdAt || 0)).getTime() < 1000 * 60 * 60 * 24 * 45,
      };
    });
    return [STATIC_COURSES[0], ...db, ...STATIC_COURSES.slice(1)];
  } catch (e) {
    console.error("[courses] falling back to the static catalogue", (e as Error).message);
    return STATIC_COURSES;
  }
}
