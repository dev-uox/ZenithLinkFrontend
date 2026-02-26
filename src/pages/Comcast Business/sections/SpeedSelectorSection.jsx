import { useState } from "react";
import SectionHeading from "../components/SectionHeading";
import SpeedCard from "../components/SpeedCard";
import { SPEED_PLANS } from "../data/speedPlans";

export default function SpeedSelectorSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="The internet speed your business needs"
          sub="Built to grow with you."
        />

        <div
          role="radiogroup"
          aria-label="Internet speed plans"
          className="grid mt-8 gap-6 md:grid-cols-3 lg:grid-cols-5"
        >
          {SPEED_PLANS.map((plan, index) => (
            <SpeedCard
              key={plan.title}
              plan={plan}
              active={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
