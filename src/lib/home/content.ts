import type { PhotoKey } from "../media";
import { SITE, WHATSAPP_URL } from "@/lib/site/facts";
/**
 * Homepage copy in one place. Numbers on the page never come from here: course counts, learner totals and
 * testimonials are read from the database (see ./data.ts) and hidden when there is nothing real to show.
 * The only figures here are the mentor's own credentials, already published on the About page.
 */

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Explore Courses", href: "/courses", mega: true },
  { label: "About Us", href: "/about" },
  { label: "Our Method", href: "/method" },
  { label: "Stories", href: "/stories" },
  { label: "Events", href: "/events" },
  { label: "Blog", href: "/blog" },
] as const;

export const AUTH = { login: "/portal", signup: "/signup" };

/** Where the hero/final "Start learning" buttons go. */
export const START_HREF = "/apply";

/** Mentor facts (published on /about). */
export const MENTOR = {
  name: "Nitienaa Rao",
  role: "Transformational Identity and Leadership Coach",
  photo: "/nitienaa-rao.webp",
  /** Colour portrait (arms crossed) used in the home page hero. */
  heroPhoto: "/nitienaa-rao-portrait.jpg",
  institutions: ["Harvard", "IIM Bangalore", "Symbiosis"],
  facts: [
    { value: "25+", label: "Years in brand, PR and communications" },
    { value: "3", label: "Institutions: Harvard, IIM Bangalore, Symbiosis" },
  ],
};

export const CATEGORIES = [
  { key: "tech", title: "Technology & Programming", desc: "Build software, automate work and understand the tools shaping every industry.", icon: "code" },
  { key: "business", title: "Business & Management", desc: "Lead teams, make sharper decisions and grow the work you are responsible for.", icon: "briefcase" },
  { key: "design", title: "Design & Creativity", desc: "Shape products, brands and stories people remember and come back to.", icon: "pen" },
  { key: "marketing", title: "Marketing & Communication", desc: "Find your audience, say the right thing and measure what lands.", icon: "megaphone" },
  { key: "personal", title: "Personal Development", desc: "See the patterns behind your choices and build habits that hold.", icon: "compass" },
  { key: "career", title: "Career Growth", desc: "Plan your next move, earn the skills it needs and show them with confidence.", icon: "trend" },
] as const;

export const BENEFITS = [
  { title: "Lived leadership experience", desc: "More than 25 years in brand, PR and communications, close to how people decide under pressure.", icon: "user" },
  { title: "Structured reflection", desc: "Week by week, with a clear start, middle and finish.", icon: "layers" },
  { title: "Practical exercises", desc: "A short practice each week, with my written feedback on your work.", icon: "target" },
  { title: "Flexible access", desc: "Join me live, or catch the replay in your portal when life gets in the way.", icon: "calendar" },
  { title: "Real-world application", desc: "You practise in the decisions you already face at work and in life.", icon: "briefcase" },
  { title: "Visible progress", desc: "See lessons completed, sessions attended and how far you have moved.", icon: "chart" },
] as const;

export const JOURNEY = [
  { title: "Begin with a resource", desc: "Start with The Pattern Check or a live masterclass and notice what feels familiar.", meta: "The Pattern Check · Masterclass" },
  { title: "Choose the right programme", desc: "Look at the format, schedule and fee, then pick the starting point that suits you.", meta: "Programme page · Apply" },
  { title: "Join me live", desc: "Work with me in live sessions, with short lessons between them.", meta: "Live sessions · Weekly lessons" },
  { title: "Practise in real situations", desc: "Take one small response into your own week and try it where it matters.", meta: "Practice · Feedback" },
  { title: "Reflect on your progress", desc: "Your portal shows what is done, what is next and what you noticed.", meta: "Learning portal · Reflection" },
  { title: "Carry the work forward", desc: "Leave with a practice you can keep using, and a certificate where applicable.", meta: "Certificate · Next step" },
] as const;

/** The ways in, listed as journeys. `cta` is the label on each row; `status: "open"` highlights it. */
export const PATHS: { title: string; desc: string; skills: string[]; status: "open" | "soon"; cta: string; href: string; cover: number; photo: PhotoKey }[] = [
  { title: "THE HUMAN OS™", desc: "A six-week leadership cohort: find the pattern running your week, name it and change what happens next.", skills: ["Six weeks", "Live cohort", "Written feedback"], status: "open", cta: "Apply", href: "/the-human-os", cover: 4, photo: "tableMeeting" },
  { title: "Private Mentorship", desc: "One to one, for when a room is too public.", skills: ["One to one", "Online", "Confidential"], status: "open", cta: "By application", href: "/private-mentorship", cover: 1, photo: "mentorWindow" },
  { title: "Workshops", desc: "One pattern, one sitting, a small room.", skills: ["Small group", "One sitting", "Guided exercise"], status: "soon", cta: "See dates", href: "/workshops", cover: 0, photo: "stickyWall" },
  { title: "For Organisations", desc: "For leadership teams that are stuck, not short on skill.", skills: ["Offsites", "In-house cohort", "Talks"], status: "soon", cta: "Start a conversation", href: "/for-organisations", cover: 2, photo: "presentationScreen" },
  { title: "The Pattern Check", desc: "A free PDF. Five minutes. Mildly uncomfortable.", skills: ["Free", "PDF", "Five minutes"], status: "soon", cta: "Get it free", href: "/pattern-check", cover: 3, photo: "studyTogether" },
];

/** Only features that exist in the product today (learner portal, course player, certificates). */
export const FEATURES = [
  { title: "Personal participant dashboard", desc: "One portal for your programme: this week's lesson, live classes, assignments and updates from me.", icon: "grid" },
  { title: "Progress tracking", desc: "Lessons completed, classes attended and an overall progress bar, saved as you go.", icon: "chart" },
  { title: "Live classes & replays", desc: "Join from your portal. Missed one? The recording is waiting for you.", icon: "video" },
  { title: "Assignments with feedback", desc: "Submit your work each week and read my written feedback.", icon: "message" },
  { title: "Verifiable certificates", desc: "Finish the programme and receive a certificate anyone can verify online.", icon: "award" },
  { title: "Learning resources", desc: "Lesson notes, videos and files sit next to each week's work.", icon: "book" },
  { title: "Mobile-friendly learning", desc: "The portal and programme player work on any phone, tablet or laptop.", icon: "phone" },
] as const;

/** Add profile URLs to show the icons in the footer. Empty entries are hidden. */
export const SOCIALS: { name: "Instagram" | "LinkedIn" | "YouTube" | "X" | "Facebook" | "WhatsApp"; href: string }[] = [
  { name: "Instagram", href: SITE.instagram },
  { name: "LinkedIn", href: SITE.linkedin },
  { name: "YouTube", href: SITE.youtube },
  { name: "X", href: SITE.x },
  { name: "Facebook", href: SITE.facebook },
  { name: "WhatsApp", href: WHATSAPP_URL },
];

export const FOOTER_COLUMNS = [
  { title: "Programme", links: [["THE HUMAN OS™", "/the-human-os"], ["The method", "/method"], ["Events and workshops", "/workshops"], ["Private Mentorship", "/private-mentorship"], ["For Organisations", "/for-organisations"]] },
  { title: "Explore", links: [["About Nitienaa", "/about"], ["Stories and proof", "/proof"], ["Journal", "/journal"], ["The Pattern Check", "/pattern-check"], ["Learner login", "/portal"]] },
  { title: "Contact", links: [["Contact", "/contact"], ["Press and Media", "/press"], ["Apply", "/apply"], ["Enrol and pay", "/enrol"]] },
] as const;

export const LEGAL = [
  ["Privacy", "/privacy"],
  ["Terms", "/terms"],
  ["Refund policy", "/refund-policy"],
] as const;
