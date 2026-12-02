import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomeHero from "@/components/home/HomeHero";
// import CourseDiscovery from "@/components/home/CourseDiscovery";
import { Community, HomeArticles, HomeEvents, PlatformIntro } from "@/components/home/HomeExtras";
import WhyLearn from "@/components/home/WhyLearn";
import Journey from "@/components/home/Journey";
import PlatformFeatures from "@/components/home/PlatformFeatures";
import Stories from "@/components/home/Stories";
import Stats from "@/components/home/Stats";
import FinalCta from "@/components/home/FinalCta";
import Preview from "@/components/home/Preview";
import { ScrollProgress } from "@/components/home/motion";
import { homeData } from "@/lib/home/data";
import { allCourses } from "@/lib/courses/data";
import { BRAND } from "@/lib/brand";
import JsonLd, { orgSchema, personSchema } from "@/components/site/JsonLd";
import { Boardroom, MethodInThreeLines, PatternsSection, PlateauIntro, WaysIn } from "@/components/site/HomeScope";

// Courses, stories and counts come from the database; refresh the page at most every 10 minutes.
export const revalidate = 600;

const title = "Nitienaa Rao | Transformational Identity and Leadership Coach";
const description = "Leadership coaching for senior professionals at a career plateau. 25+ years of experience. THE HUMAN OS™: a six-week cohort, by application.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", images: [{ url: "/nitienaa-rao.webp", width: 1168, height: 1336, alt: BRAND }] },
  twitter: { card: "summary_large_image", title, description },
};

export default async function Home() {
  const [{ stories, stats, programme, events, posts, samplePosts }, catalog] = await Promise.all([homeData(), allCourses()]);
  return (
    <div className="theme-brand bg-paper text-ink">
      <JsonLd data={[personSchema, orgSchema]} />
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <HomeHero programme={programme} />
        <PlateauIntro />
        <PatternsSection />
        <MethodInThreeLines />
        <Boardroom />
        <WaysIn />
        <PlatformIntro />
        {/* Hidden for now: the scope document removes the course catalogue from the home page. Restore by uncommenting.
        <CourseDiscovery courses={catalog} /> */}
        <WhyLearn />
        <Journey />
        <Preview />
        <Community />
        <PlatformFeatures />
        <Stories stories={stories} />
        <HomeEvents events={events} />
        <HomeArticles posts={posts} sample={samplePosts} />
        <Stats stats={stats} />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
