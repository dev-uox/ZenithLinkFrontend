import { Helmet } from "react-helmet-async";
import HeroSection from "./sections/HeroSection";
import ZipLookupSection from "./sections/ZipLookupSection";
import PricingSection from "./sections/PricingSection";
import EverythingPlanSection from "./sections/EverythingPlanSection";
import CapabilitiesSection from "./sections/CapabilitiesSection";
import DevicesSection from "./sections/DevicesSection";
import FAQSection from "./sections/FAQSection";
import CTASection from "./sections/CTASection";

export default function SpectrumVoIPPage() {
  return (
    <main className="bg-white text-slate-900">
      <Helmet>
        <title>SpectrumVoIP — Business Hosted VoIP</title>
        <meta
          name="description"
          content="SpectrumVoIP business phone systems with transparent pricing and unlimited support."
        />
      </Helmet>

      <HeroSection />
      <ZipLookupSection />
      <PricingSection />
      <EverythingPlanSection />
      <CapabilitiesSection />
      <DevicesSection />
      <FAQSection />
      <CTASection />
    </main>
  );
}