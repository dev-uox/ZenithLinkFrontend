import HeroSection from "./sections/HeroSection";
import ZipChecker from "./sections/ZipChecker";
import PlansSection from "./sections/PlansSection";
import WhySection from "./sections/WhySection";
import DealsSection from "./sections/DealsSection";
import ComparisonSection from "./sections/ComparisonSection";
import AddOnsSection from "./sections/AddOnsSection";
import CoverageSection from "./sections/CoverageSection";
import FAQSection from "./sections/FAQSection";

export default function ATTBusinessPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <HeroSection />
      <ZipChecker />
      <PlansSection />
      <WhySection />
      <DealsSection />
      <ComparisonSection />
      <AddOnsSection />
      <CoverageSection />
      <FAQSection />
    </div>
  );
}
