import { useState } from "react";
import { PLANS } from "../data/plans";
import PlanCard from "../components/PlanCard";
import PillToggle from "../components/PillToggle";

export default function PlansSection() {
  const [wireless, setWireless] = useState(false);
  const [openAll, setOpenAll] = useState(false);

  return (
    <section className="py-20">
      <h2 className="text-3xl font-bold text-center">Plans & Pricing</h2>

      

      <div className="mt-10 grid md:grid-cols-5 gap-6 max-w-7xl mx-auto px-4">
        {PLANS.map((p) => (
          <PlanCard
            key={p.tier}
            plan={p}
            price={wireless ? p.price : p.was}
            open={openAll}
            toggle={() => setOpenAll(!openAll)}
          />
        ))}
      </div>
    </section>
  );
}
