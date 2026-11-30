import type { PhotoKey } from "../media";

/**
 * Course catalogue for discovery (header mega menu, /courses, homepage).
 *
 * REAL offerings are the ones that exist on the platform today and link to their live pages.
 * Published self-paced courses from the dashboard are added at runtime (see ./data.ts).
 *
 * SAMPLE courses are placeholders for development only, so the discovery UI can be built and tested.
 * They are clearly marked "Sample", have no instructor, price or rating, and are hidden in production
 * (unless NEXT_PUBLIC_SHOW_SAMPLE_COURSES=1). Delete them, or replace them with real courses, before launch.
 */

export type Level = "Beginner" | "Intermediate" | "Advanced" | "All levels";

export type Course = {
  slug: string;
  title: string;
  desc: string;
  category: CategoryKey;
  level: Level;
  format: string;
  duration?: string;
  instructor?: string;
  href: string;
  image: PhotoKey;
  /** a real course's own cover image (overrides `image`) */
  imageUrl?: string;
  featured?: boolean;
  isNew?: boolean;
  free?: boolean;
  sample?: boolean;
  outcomes?: string[];
};

export const CATEGORY_LIST = [
  { key: "personal", title: "Personal Development", desc: "See the patterns behind your choices and build habits that hold.", icon: "compass", image: "journaling" },
  { key: "communication", title: "Communication", desc: "Say what you mean, listen well and handle hard conversations.", icon: "message", image: "conversation" },
  { key: "leadership", title: "Business & Leadership", desc: "Lead teams, make sharper decisions and grow your responsibility.", icon: "briefcase", image: "teamWorkshop" },
  { key: "career", title: "Career Development", desc: "Plan your next move and show your skills with confidence.", icon: "trend", image: "mentoring" },
  { key: "tech", title: "Technology & Programming", desc: "Build software and understand the tools shaping every industry.", icon: "code", image: "laptopLearner" },
  { key: "design", title: "Design & Creativity", desc: "Shape products and stories people remember.", icon: "pen", image: "stickyWall" },
  { key: "marketing", title: "Marketing", desc: "Find your audience, say the right thing and measure what lands.", icon: "megaphone", image: "presentationScreen" },
] as const satisfies readonly { key: string; title: string; desc: string; icon: string; image: PhotoKey }[];

export type CategoryKey = (typeof CATEGORY_LIST)[number]["key"];

const COACH = "Nitienaa Rao";

/** Live today. */
export const REAL_COURSES: Course[] = [
  {
    slug: "the-human-os",
    title: "THE HUMAN OS™",
    desc: "A six-week programme to see the pattern that runs your choices and build a different response. Live classes, weekly practice and written feedback.",
    category: "personal",
    level: "All levels",
    format: "Live cohort",
    duration: "6 weeks",
    instructor: COACH,
    href: "/programme",
    image: "mentor",
    featured: true,
    outcomes: ["A clear name for your main pattern", "A weekly practice you can keep using", "Written feedback on your work", "A certificate and a retest"],
  },
  {
    slug: "free-masterclass",
    title: "Free live masterclass",
    desc: "Two hours, live: how a pattern works, a guided exercise to map your own, and open questions.",
    category: "personal",
    level: "Beginner",
    format: "Live online",
    duration: "2 hours",
    instructor: COACH,
    href: "/events",
    image: "groupSession",
    free: true,
  },
  {
    slug: "pattern-check-guide",
    title: "The free starter guide",
    desc: "A short guide sent to your inbox, with the five-minute Pattern Check to name your pattern.",
    category: "personal",
    level: "Beginner",
    format: "Guide",
    duration: "5 minutes",
    instructor: COACH,
    href: "/free-resource",
    image: "journaling",
    free: true,
  },
];

const S = (c: Omit<Course, "href" | "sample">): Course => ({ ...c, href: `/courses/${c.slug}`, sample: true });

/** Development-only placeholders. Not real courses. */
export const SAMPLE_COURSES: Course[] = [
  S({ slug: "sample-difficult-conversations", title: "Sample course: Difficult conversations", desc: "Placeholder for a communication course. Replace with a real course before launch.", category: "communication", level: "Intermediate", format: "Self-paced", duration: "4 weeks", image: "casualTalk", isNew: true, outcomes: ["Placeholder outcome one", "Placeholder outcome two"] }),
  S({ slug: "sample-leading-teams", title: "Sample course: Leading small teams", desc: "Placeholder for a leadership course. Replace with a real course before launch.", category: "leadership", level: "Intermediate", format: "Live cohort", duration: "5 weeks", image: "whiteboardPair", featured: true }),
  S({ slug: "sample-career-planning", title: "Sample course: Planning your next career move", desc: "Placeholder for a career course. Replace with a real course before launch.", category: "career", level: "Beginner", format: "Self-paced", duration: "3 weeks", image: "mentorWindow", isNew: true }),
  S({ slug: "sample-web-foundations", title: "Sample course: Web development foundations", desc: "Placeholder for a technology course. Replace with a real course before launch.", category: "tech", level: "Beginner", format: "Self-paced", duration: "8 weeks", image: "headphonesLearner" }),
  S({ slug: "sample-data-basics", title: "Sample course: Working with data", desc: "Placeholder for a technology course. Replace with a real course before launch.", category: "tech", level: "Intermediate", format: "Self-paced", duration: "6 weeks", image: "studyTogether", isNew: true }),
  S({ slug: "sample-ux-research", title: "Sample course: UX research basics", desc: "Placeholder for a design course. Replace with a real course before launch.", category: "design", level: "Beginner", format: "Live cohort", duration: "4 weeks", image: "stickyWall" }),
  S({ slug: "sample-storytelling", title: "Sample course: Storytelling for presentations", desc: "Placeholder for a communication course. Replace with a real course before launch.", category: "communication", level: "All levels", format: "Workshop", duration: "1 day", image: "brickWorkshop" }),
  S({ slug: "sample-content-marketing", title: "Sample course: Content marketing", desc: "Placeholder for a marketing course. Replace with a real course before launch.", category: "marketing", level: "Beginner", format: "Self-paced", duration: "4 weeks", image: "presentationScreen", isNew: true }),
  S({ slug: "sample-decision-making", title: "Sample course: Better decisions under pressure", desc: "Placeholder for a leadership course. Replace with a real course before launch.", category: "leadership", level: "Advanced", format: "Live cohort", duration: "3 weeks", image: "tableMeeting" }),
];

/** Samples only show in development, or when explicitly enabled. */
export const SHOW_SAMPLES = process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_SAMPLE_COURSES === "1";

export const STATIC_COURSES: Course[] = [...REAL_COURSES, ...(SHOW_SAMPLES ? SAMPLE_COURSES : [])];

export const categoryOf = (k: CategoryKey) => CATEGORY_LIST.find((c) => c.key === k)!;
export const coursesIn = (k: CategoryKey, list: Course[] = STATIC_COURSES) => list.filter((c) => c.category === k);
