import { WHY } from "../data/why";

export default function WhySection() {
  return (
    <section className="bg-gray-50 py-14">
      <h2 className="text-center text-4xl font-bold">
        Why AT&T Business Fiber?
      </h2>

      <div className="mt-10 grid gap-6 max-w-7xl mx-auto px-4 md:grid-cols-3">
        {WHY.map((w, i) => {
          const Icon = w.icon;

          return (
            <div
              key={i}
              className="border rounded-xl p-6 bg-white text-center hover:shadow-md transition"
            >
              <Icon className="text-gray-700 text-6xl mx-auto" />
              <h3 className="mt-4 font-semibold text-xl">{w.title}</h3>
              <p className="mt-2 text-gray-600">{w.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
