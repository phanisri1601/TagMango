/**
 * Words for the public website. Pages read the coach's real name, programme name and price from the dashboard;
 * everything else here is draft copy for the coach to replace (the scope says copy is "drafted from your content and approved by you").
 */
export type Post = { slug: string; title: string; excerpt: string; body: string; date: string; image?: string; directAnswer?: string; tryThis?: string; faq?: [string, string][]; category?: string; illustrative?: boolean };

/** Shown only until a first article is published from Website > Journal. The copy is from the content document and awaits approval. */
export const BLOG_SAMPLES: Post[] = [
  {
    slug: "why-do-we-keep-saying-yes",
    title: "Why do we keep saying yes when we mean no?",
    excerpt: "You know the feeling. You agree to one more thing and spend the rest of the day wondering why.",
    body: "Before you ask how to say no, ask what saying yes is protecting.",
    date: "2026-12-05",
    category: "Patterns",
    tryThis: "This week, notice the moment you agree before you have considered your own capacity.",
    illustrative: true,
  },
];

export const METHOD_STEPS = [
  { n: "01", t: "Notice", d: "Spot the situation where you keep reacting the same way. We begin with the Pattern Check, then a live masterclass." },
  { n: "02", t: "Name", d: "Give the pattern a plain name, see how strongly it runs, and see which other patterns travel with it." },
  { n: "03", t: "Map", d: "Trace when it starts, what it protects, and what it costs. Small, concrete, in your own words." },
  { n: "04", t: "Change", d: "Weekly practices and live classes build the gap between trigger and response, with feedback on your work." },
  { n: "05", t: "Hold", d: "Finish with a certificate, a retest to see how far you have moved, and a clear next step." },
];

export const PROGRAMME_WEEKS = ["Week 1 · See the pattern", "Week 2 · Trace where it starts", "Week 3 · What it protects", "Week 4 · The pause", "Week 5 · Practise with others", "Week 6 · Hold the change"];

export const PRESS_KIT = { line: "Nitienaa Rao is a coach who helps people see the patterns that run their choices, through THE HUMAN OS™ programme.", contact: "For interviews, podcasts or speaking, use the contact page." };

/** Detail for each method stage, drawn from the method, programme and events copy above. Edit freely. */
export const METHOD_DETAIL: Record<string, { activities: string[]; outcome: string }> = {
  Notice: { activities: ["Take the free Pattern Check", "Join the live masterclass", "Pick the situation that keeps repeating"], outcome: "You can point to the moment where you keep reacting the same way." },
  Name: { activities: ["Give the pattern a plain name", "See how strongly it runs", "Spot the patterns that travel with it"], outcome: "Your pattern has a name, and it loses some of its grip." },
  Map: { activities: ["Trace when it starts", "Note what it protects", "Write down what it costs, in your own words"], outcome: "A small, concrete map of how the pattern works for you." },
  Change: { activities: ["Weekly lessons and live classes", "A small practice to try at work or at home", "Written feedback on your assignment"], outcome: "A wider gap between the trigger and your response." },
  Hold: { activities: ["Retake the Pattern Check", "Receive your certificate", "Agree a clear next step"], outcome: "Visible, measured change, and a practice you can keep using." },
};
