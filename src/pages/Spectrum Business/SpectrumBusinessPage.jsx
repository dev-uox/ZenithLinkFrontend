import HeroSection from "./sections/HeroSection";
import ZipChecker from "./sections/ZipChecker";
import BundleSection from "./sections/BundleSection";
import ConnectionsSection from "./sections/ConnectionsSection";
import WhyChooseSection from "./sections/WhyChooseSection";
import LearnMoreSection from "./sections/LearnMoreSection";
import SpeakWithSpecialist from "./sections/SpeakWithSpecialist";
import FAQSection from "./sections/FAQSection";

export default function SpectrumBusinessPage() {
  return (
    <div className="bg-white text-gray-900">
      <HeroSection />
      <ZipChecker />
      <BundleSection />
      <ConnectionsSection />
      <WhyChooseSection />
      <LearnMoreSection />
      <SpeakWithSpecialist />
      <FAQSection />
    </div>
  );
}
