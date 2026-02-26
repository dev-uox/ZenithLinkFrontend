import HeroSection from "./sections/HeroSection";
import SearchSection from "./sections/SearchSection";
import ResultsSection from "./sections/ResultsSection";
import ProvidersSection from "./sections/ProvidersSection";
import WhyChooseUs from "./sections/WhyChooseUs";
import SpeedGuide from "./sections/SpeedGuide";
import ToolsSection from "./sections/ToolsSection";
import TestimonialsSection from "./sections/TestimonialsSection";
import FAQSection from "./sections/FAQSection";
import FloatingCTA from "./components/FloatingCTA";
import Explenation from "./sections/Explanation";

export default function HomePage() {
  return (
    <div className="font-sans bg-white text-gray-900 overflow-x-hidden">
      <HeroSection />
      <SearchSection />
      <ResultsSection />
      <ProvidersSection />
      <Explenation/>
      <WhyChooseUs />
      <SpeedGuide />
      <ToolsSection />
      <TestimonialsSection />
      <FAQSection />
      <FloatingCTA />
    </div>
  );
}
