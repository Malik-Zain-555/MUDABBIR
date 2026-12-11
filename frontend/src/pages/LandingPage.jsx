import ServicesCarousel from "../components/landing/ServicesCarousel";
import MarqueeStrip from "../components/landing/MarqueeStrip";
import IntroVideo from "../components/landing/IntroVideo";
import OurServices from "../components/landing/OurServices";
import TrendingSection from "../components/landing/TrendingSection";
import AiDuroosBox from "../components/landing/AiDuroosBox";
import StatsCircles from "../components/landing/StatsCircles";
import PageShell from "../components/ui/PageShell";

export default function LandingPage() {
  return (
    <PageShell>
      <ServicesCarousel />
      <MarqueeStrip />
      <OurServices
        eyebrow="Explore"
        title="Our Services"
        subtitle="What people are studying on Mudabbir right now."
      />
      <TrendingSection />
      <OurServices
        title="AI Content Generation"
      />
      <AiDuroosBox />
      <IntroVideo />
      <OurServices title="Mudabbir Statistics" />
      <StatsCircles />
    </PageShell>
  );
}
