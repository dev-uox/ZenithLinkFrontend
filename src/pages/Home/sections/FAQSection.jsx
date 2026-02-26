export default function FAQSection() {
  const faqs = [
    {
      q: "Which is the best internet provider in my area?",
      a: "It depends on your location. Use the ZIP code search to view top providers available in your region.",
    },
    {
      q: "What speed do I need for streaming?",
      a: "At least 25 Mbps per user is recommended for smooth HD streaming. For 4K or multiple devices, go higher.",
    },
    {
      q: "Are there any installation charges?",
      a: "Some providers offer free installation, while others charge a one-time fee. Check the plan details.",
    },
    {
      q: "Can I change my plan later?",
      a: "Yes, most providers allow upgrades or downgrades. Contract plans may have restrictions.",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-10">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((f, i) => (
            <details
              key={i}
              className="bg-white border rounded-lg p-4 cursor-pointer"
            >
              <summary className="font-semibold text-xl">{f.q}</summary>
              <p className="mt-2 text-gray-700 text-lg">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
