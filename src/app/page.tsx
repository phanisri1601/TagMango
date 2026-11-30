import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MeetHer from "@/components/MeetHer";
import Hero from "@/components/Hero";
import Marquee from "@/components/home/Marquee";
import Mirror from "@/components/home/Mirror";
import Method from "@/components/home/Method";
import SixWeeks from "@/components/home/SixWeeks";
import Included from "@/components/home/Included";
import Start from "@/components/home/Start";
import Questions from "@/components/home/Questions";
import { TopProgress } from "@/components/home/motion";

export default function Home() {
  return (
    <div className="theme-brand">
      <TopProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <MeetHer />
        <Mirror />
        <Method />
        <SixWeeks />
        <Included />
        <Start />
        <Questions />
        <Footer />
      </main>
    </div>
  );
}
