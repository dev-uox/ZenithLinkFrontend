import { why } from "../data/why";
import { FaCheckCircle } from "react-icons/fa";

export default function WhyChooseSection() {
  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        {why.map((w, i) => (
          <div key={i} className="bg-white rounded-xl overflow-hidden border">
            <img src={w.img} className="h-48 w-full object-cover" />
            <div className="p-6">
              <h3 className="text-2xl font-semibold">{w.title}</h3>
              <ul className="mt-3 space-y-2">
                {w.bullets.map((b, j) => (
                  <li key={j} className="flex gap-2">
                    <FaCheckCircle className="text-green-600 mt-1" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
