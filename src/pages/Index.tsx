import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import UseCaseSection from "@/components/UseCaseSection";
import FaqSection from "@/components/FaqSection";
import CtaFooter from "@/components/CtaFooter";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <UseCaseSection />
      <FaqSection />
      <CtaFooter />
    </div>
  );
};

export default Index;
