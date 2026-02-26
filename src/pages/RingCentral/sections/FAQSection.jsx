import { FAQS } from "../data/ringcentralData";

export default function FAQSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-10">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {FAQS.map((f, i) => (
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
