import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import WirelessToggle from "../components/WirelessToggle";
import PlanCard from "../components/PlanCard";
import { PLANS } from "../data/plans";

export default function PlansSection() {
  const [withWireless, setWithWireless] = useState(false);
  const [openAll, setOpenAll] = useState(false); // ✅ FIX

  return (
    <section className="py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-5xl font-bold text-center">
          Get fast speeds and low pricing
        </h2>

        <p className="text-center text-gray-600 mt-2">
          Pick from 300Mbps to 5Gbps with all-inclusive business features
          (Wi-Fi, static IP add-ons, and more).
        </p>

        <div className="mt-6 flex items-center justify-center">
          <WirelessToggle value={withWireless} onChange={setWithWireless} />
        </div>

        {/* Desktop grid */}
        <div className="hidden sm:grid mt-6 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {PLANS.map((p, i) => (
            <PlanCard
              key={i}
              plan={p}
              withWireless={withWireless}
              open={openAll}
              onToggle={() => setOpenAll(v => !v)}
            />
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="sm:hidden mt-6">
          <Swiper spaceBetween={16} slidesPerView={1.1} loop>
            {PLANS.map((p, i) => (
              <SwiperSlide key={i}>
                <PlanCard
                  plan={p}
                  withWireless={withWireless}
                  open={openAll}
                  onToggle={() => setOpenAll(v => !v)}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <p className="mt-4 text-[11px] text-gray-500 text-center">
          *Limited-time offer. Qualifying service and terms required. Equipment,
          taxes &amp; fees extra. Actual speeds vary and are not guaranteed.
        </p>
      </div>
    </section>
  );
}
