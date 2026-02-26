import React from "react";

// sections
import HeroSection from "./sections/HeroSection";
import ZipLookupSection from "./sections/ZipLookupSection";
import PlansSection from "./sections/PlansSection";
import WhySection from "./sections/WhySection";
import ComparisonSection from "./sections/ComparisonSection";
import AddOnsSection from "./sections/AddOnsSection";
import CoverageSection from "./sections/CoverageSection";
import FAQSection from "./sections/FAQSection";

export default function AccBusiness() {
  return (
    <div className="bg-white text-gray-900">

      <HeroSection />
      <ZipLookupSection />
      <PlansSection />
      <WhySection />
      <ComparisonSection />
      <AddOnsSection />
      <CoverageSection />
      <FAQSection />
    </div>
  );
}
