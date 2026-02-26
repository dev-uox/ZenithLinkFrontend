import DealCard from "../components/DealCard";
import { DEALS } from "../data/deals";

export default function DealsSection() {
  return (
    <section className="py-14 bg-red-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-5xl font-bold text-center text-gray-900">
          Great deals to help grow your business
        </h2>

        <div className="mt-10 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {DEALS.map((d, i) => (
            <DealCard key={i} d={d} />
          ))}
        </div>
      </div>
    </section>
  );
}
