import { Policy } from "@/components/growth/Policy";
import { SITE, meta } from "@/lib/site/facts";

export const metadata = meta("Privacy policy | Nitienaa Rao", "What Nitienaa Rao collects when you use the website forms, and which tools receive it.", "/privacy");

const Contact = () => SITE.email ? <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> : <a className="underline" href="/contact">the contact page</a>;

export default function Privacy() {
  return (
    <Policy title="Privacy policy">
      <p>Your privacy matters. This policy explains how personal information is collected, used, stored and shared when you interact with this website.</p>
      <p>It covers what {SITE.name} collects through the website forms, the Pattern Check, masterclass registration, call booking and the learning portal.</p>
      <h2>What we collect</h2>
      <ul><li>Your name, email address and, if you give it, your WhatsApp number.</li><li>What you write in the Apply and Contact forms, and your Pattern Check answers and scores.</li><li>Your masterclass registration, call booking, attendance and programme progress.</li><li>Which link or page brought you here.</li><li>Anonymous visit statistics, only if you accept analytics cookies.</li></ul>
      <h2>How we use it</h2>
      <p>To reply to you, to read your application, to send what you asked for (such as your result, reminders and class notices) and to run the programme. We send the occasional note only if you ticked the box. Every email can be unsubscribed from. We message you on WhatsApp only if you opted in.</p>
      <h2>Tools that receive your data</h2>
      <ul>
        <li><b>Database and hosting:</b> Google Firebase and Vercel, where your entries are stored.</li>
        <li><b>Email:</b> EmailJS, which sends our emails.</li>
        <li><b>WhatsApp:</b> Twilio, which sends the WhatsApp messages you opted in to.</li>
        <li><b>Payments:</b> Razorpay, if you pay for a workshop or programme. Card details go to Razorpay, never to us.</li>
        <li><b>Files and video:</b> Cloudinary and Metered, which store images and run live sessions.</li>
        <li><b>Analytics and advertising, only after you accept cookies:</b> Google Analytics 4 and Tag Manager, the Meta pixel and the LinkedIn Insight tag.</li>
      </ul>
      <h2>Who can see your record</h2>
      <p>Only {SITE.name} and named team members. We do not sell your data. The tools above process it on our behalf.</p>
      <h2>Your rights</h2>
      <p>You can ask to see, correct or delete your data, or withdraw consent, by writing to <Contact />.</p>
    </Policy>
  );
}
