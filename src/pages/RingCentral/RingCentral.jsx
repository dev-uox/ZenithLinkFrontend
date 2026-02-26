import React from "react";

import HeroSection from "./sections/HeroSection";
import ZipLookupSection from "./sections/ZipLookupSection";
import BenefitsSection from "./sections/BenefitsSection";
import PricingSection from "./sections/PricingSection";
import FeaturesSection from "./sections/FeaturesSection";
import AIReceptionistSection from "./sections/AIReceptionistSection";
import StatsSection from "./sections/StatsSection";
import FAQSection from "./sections/FAQSection";
import FinalCTASection from "./sections/FinalCTASection";

export default function RingCentral() {
  return (
    <div className="bg-red-50/30 text-gray-900">
      <HeroSection />
      <ZipLookupSection />
      <BenefitsSection />
      <PricingSection />
      <FeaturesSection />
      <AIReceptionistSection />
      <StatsSection />
        <FinalCTASection />
      <FAQSection />
    
    </div>
  );
}
