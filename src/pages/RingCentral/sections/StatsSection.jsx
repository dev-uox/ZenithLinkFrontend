const STATS = [
  { value: "35%", text: "Increase in productivity" },
  { value: "$1K+", text: "Annual cost savings" },
  { value: "9.1", text: "Customer NPS score" },
  { value: "40%", text: "Agent efficiency boost" },
];

export default function StatsSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className=" text-center text-4xl font-extrabold">
        Real results for real businesses
      </h2>

      <div className="mt-8 grid md:grid-cols-4 gap-6">
        {STATS.map((s) => (
          <div key={s.value} className="border p-10 text-center">
            <div className="text-6xl font-bold">{s.value}</div>
            <p className="mt-2 text-gray-600">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}