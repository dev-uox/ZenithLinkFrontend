import { WHY } from "../data/why";

export default function WhySection() {
  return (
    <section className="bg-gray-50 py-16">
      <h2 className="text-3xl font-bold text-center">
        Why ACC Business?
      </h2>

      <div className="mt-10 grid md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
        {WHY.map((w) => {
          const Icon = w.icon;

          return (
            <div
              key={w.title}
              className="bg-white p-8 rounded-xl border text-center hover:shadow-md transition"
            >
              <Icon className="text-5xl text-red-600 mx-auto" />
              <h3 className="mt-4 text-lg font-bold">{w.title}</h3>
              <p className="text-gray-600 mt-2">{w.copy}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
