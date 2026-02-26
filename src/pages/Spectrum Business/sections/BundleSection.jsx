import { bundles } from "../data/bundles";
import BundleCard from "../components/BundleCard";

export default function BundleSection() {
  return (
    <section className="bg-gray-50 py-12">
      <div className=" max-w-5xl mx-auto px-6 space-y-6">
        {bundles.map((b, i) => (
          <BundleCard key={i} item={b} />
        ))}
      </div>
    </section>
  );
}
