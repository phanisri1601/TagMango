import type { PhotoKey } from "../media";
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
  role: "Transformational Identity Mentor",
  photo: "/nitienaa-rao.webp",
  /** Colour portrait (arms crossed) used in the home page hero. */
  heroPhoto: "/nitienaa-rao-portrait.jpg",
  institutions: ["Harvard", "IIM Bangalore", "Symbiosis"],
  facts: [
    { value: "20+", label: "Years in brand and communications" },
    { value: "₹170 Cr+", label: "Growth capital raised as co-founder" },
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
  { title: "Expert-led learning", desc: "Taught by practitioners with decades in the rooms they teach about, not by generic content.", icon: "user" },
  { title: "Structured learning journeys", desc: "Week-by-week programmes with a clear start, middle and finish.", icon: "layers" },
  { title: "Practical skill development", desc: "Weekly assignments you submit and get written feedback on.", icon: "target" },
  { title: "Flexible learning", desc: "Join live, or catch the replay in your portal when life gets in the way.", icon: "calendar" },
  { title: "Career-focused education", desc: "Learning designed around the decisions you make at work and in life.", icon: "briefcase" },
  { title: "Progress tracking", desc: "See lessons completed, classes attended and how far you have moved.", icon: "chart" },
] as const;

export const JOURNEY = [
  { title: "Discover your interests", desc: "Start with a free masterclass or resource and see what fits where you are now.", meta: "Free masterclass · Free resource" },
  { title: "Choose your learning path", desc: "Pick a structured programme with a clear outcome, schedule and price.", meta: "Programme page · Apply" },
  { title: "Learn from expert instructors", desc: "Live classes with a mentor who has done the work, plus short weekly lessons.", meta: "Live classes · Weekly lessons" },
  { title: "Practise your skills", desc: "Apply each week's idea in a real assignment and get written feedback on it.", meta: "Assignments · Feedback" },
  { title: "Track your progress", desc: "Your learner portal shows what is done, what is next and what you missed.", meta: "Learner portal · Reminders" },
  { title: "Achieve your goals", desc: "Finish with a verifiable certificate and a clear next step.", meta: "Certificate · Next step" },
] as const;

/**
 * Learning paths. `href` + `status: "open"` for paths that are live on the platform; the others invite people to
 * register interest through the application form until they launch. Edit freely.
 */
export const PATHS: { title: string; desc: string; skills: string[]; status: "open" | "soon"; href: string; cover: number; photo: PhotoKey }[] = [
  { title: "Full Stack Development", desc: "From the first line of HTML to shipping a working web application, one layer at a time.", skills: ["Front end", "APIs", "Databases", "Deployment"], status: "soon", href: "/apply", cover: 1, photo: "headphonesLearner" },
  { title: "UI/UX Design", desc: "Research, wireframe, prototype and test interfaces people find easy to use.", skills: ["Research", "Wireframes", "Prototyping", "Usability"], status: "soon", href: "/apply", cover: 0, photo: "stickyWall" },
  { title: "Digital Marketing", desc: "Plan campaigns, write copy that converts and read the numbers behind them.", skills: ["Strategy", "Content", "Paid media", "Analytics"], status: "soon", href: "/apply", cover: 2, photo: "presentationScreen" },
  { title: "Data Analytics", desc: "Ask better questions of data, clean it, analyse it and present what it means.", skills: ["Spreadsheets", "SQL", "Visualisation", "Storytelling"], status: "soon", href: "/apply", cover: 3, photo: "studyTogether" },
  { title: "Business Skills", desc: "Communicate, decide and lead with clarity, starting with the patterns that run your choices.", skills: ["Self-awareness", "Decisions", "Leadership", "Communication"], status: "open", href: "/programme", cover: 4, photo: "tableMeeting" },
];

/** Only features that exist in the product today (learner portal, course player, certificates). */
export const FEATURES = [
  { title: "Personal learner dashboard", desc: "One portal for your programme: this week's lesson, live classes, assignments and updates from your mentor.", icon: "grid" },
  { title: "Progress tracking", desc: "Lessons completed, classes attended and an overall progress bar, saved as you go.", icon: "chart" },
  { title: "Live classes & replays", desc: "Join from your portal. Missed one? The recording is waiting for you.", icon: "video" },
  { title: "Assignments with feedback", desc: "Submit your work each week and read written feedback from your mentor.", icon: "message" },
  { title: "Verifiable certificates", desc: "Finish the programme and receive a certificate anyone can verify online.", icon: "award" },
  { title: "Learning resources", desc: "Lesson notes, videos and files sit next to each week's work.", icon: "book" },
  { title: "Mobile-friendly learning", desc: "The portal and course player work on any phone, tablet or laptop.", icon: "phone" },
] as const;

/** Add profile URLs to show the icons in the footer. Empty entries are hidden. */
export const SOCIALS: { name: "Instagram" | "LinkedIn" | "YouTube" | "X" | "Facebook"; href: string }[] = [
  { name: "Instagram", href: "" },
  { name: "LinkedIn", href: "" },
  { name: "YouTube", href: "" },
  { name: "X", href: "" },
  { name: "Facebook", href: "" },
];

export const FOOTER_COLUMNS = [
  { title: "Explore", links: [["All courses", "/courses"], ["Learning categories", "/courses#all"], ["Learning paths", "/#paths"], ["Featured courses", "/#courses"], ["THE HUMAN OS™", "/programme"]] },
  { title: "Platform", links: [["About us", "/about"], ["Our method", "/method"], ["Learner stories", "/stories"], ["Events", "/events"], ["Blog", "/blog"]] },
  { title: "Resources", links: [["Learning resources", "/free-resource"], ["FAQs", "/programme#faq"], ["Contact us", "/contact"], ["Help and support", "/contact"], ["Learner login", "/portal"], ["Press and media", "/press"]] },
] as const;

export const LEGAL = [
  ["Privacy Policy", "/privacy"],
  ["Terms & Conditions", "/terms"],
  ["Refund Policy", "/refund-policy"],
] as const;
