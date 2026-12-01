import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomeHero from "@/components/home/HomeHero";
import Categories from "@/components/home/Categories";
import CourseDiscovery from "@/components/home/CourseDiscovery";
import { Community, HomeArticles, HomeEvents, PlatformIntro } from "@/components/home/HomeExtras";
import WhyLearn from "@/components/home/WhyLearn";
import Journey from "@/components/home/Journey";
import Paths from "@/components/home/Paths";
import PlatformFeatures from "@/components/home/PlatformFeatures";
import Stories from "@/components/home/Stories";
import Stats from "@/components/home/Stats";
import FinalCta from "@/components/home/FinalCta";
import Preview from "@/components/home/Preview";
import { ScrollProgress } from "@/components/home/motion";
import { homeData } from "@/lib/home/data";
import { allCourses } from "@/lib/courses/data";
import { BRAND } from "@/lib/brand";

// Courses, stories and counts come from the database; refresh the page at most every 10 minutes.
export const revalidate = 600;

const description = "Discover new skills, explore expert-led courses and build the knowledge you need to achieve your goals. Live classes, structured learning paths, progress tracking and verifiable certificates.";

export const metadata: Metadata = {
  title: `${BRAND} | Learn today. Build tomorrow.`,
  description,
  openGraph: { title: `${BRAND} | Learn today. Build tomorrow.`, description, type: "website", images: [{ url: "/nitienaa-rao.webp", width: 1168, height: 1336, alt: BRAND }] },
  twitter: { card: "summary_large_image", title: `${BRAND} | Learn today. Build tomorrow.`, description },
};

export default async function Home() {
  const [{ stories, stats, programme, events, posts, samplePosts }, catalog] = await Promise.all([homeData(), allCourses()]);
  return (
    <div className="theme-brand bg-paper text-ink">
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <HomeHero programme={programme} />
        <PlatformIntro />
        <CourseDiscovery courses={catalog} />
        <Categories courses={catalog} />
        <WhyLearn />
        <Journey />
        <Preview />
        <Paths />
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
