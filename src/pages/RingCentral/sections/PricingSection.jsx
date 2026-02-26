import { useState } from "react";
import { PLANS } from "../data/ringcentralData";
import PriceToggle from "../components/PriceToggle";
import PlanCard from "../components/PlanCard";

export default function PricingSection() {
  const [annual, setAnnual] = useState(true);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center">
        <h2 className="text-4xl font-extrabold">Pick the perfect plan</h2>
        <PriceToggle annual={annual} onChange={setAnnual} />
      </div>

      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {PLANS.map((p) => (
          <PlanCard key={p.name} plan={p} annual={annual} />
        ))}
      </div>
    </section>
  );
}
