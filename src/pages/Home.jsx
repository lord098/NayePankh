import HeroBanner from "../components/home/HeroBanner";
import ImpactStats from "../components/home/ImpactStats";
import MissionSection from "../components/home/MissionSection";
import FeaturedCampaigns from "../components/home/FeaturedCampaigns";
import TestimonialCarousel from "../components/home/TestimonialCarousel";
import CTASection from "../components/home/CTASection";

export default function Home() {
  return (
    <>
      <HeroBanner />
      <ImpactStats />
      <MissionSection />
      <FeaturedCampaigns />
      <TestimonialCarousel />
      <CTASection />
    </>
  );
}
