import "../styles/landing.css";
import Navbar from "../components/landing/Navbar";
import ServicesCarousel from "../components/landing/ServicesCarousel";
import MarqueeStrip from "../components/landing/MarqueeStrip";
import IntroVideo from "../components/landing/IntroVideo";
import OurServices from "../components/landing/OurServices";
import TrendingSection from "../components/landing/TrendingSection";
import AiDuroosBox from "../components/landing/AiDuroosBox";
import StatsCircles from "../components/landing/StatsCircles";
import Footer from "../components/landing/Footer";

import "../index.css";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F2F4F1] font-['Open_Sans',sans-serif] text-[#1B2A23]">
      <Navbar />
      <main>
        <ServicesCarousel />
        <MarqueeStrip />
        <IntroVideo />
        <OurServices title={"Our Services"} subtitle={"Do something"} />
        <TrendingSection />
        <OurServices title={"AI Content Generation"} subtitle={"AI stuff"}/>
        <AiDuroosBox />
        <OurServices title={"Stats"} subtitle={"Stats Of everything"}/>
        <StatsCircles />
      </main>
      <Footer />
    </div>
  );
}
