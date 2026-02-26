import { FAQS } from "../data/faqs";

export default function FAQSection() {
  return (
    <section className="py-14 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-extrabold text-center">
          Frequently asked questions
        </h2>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {FAQS.map((f) => (
            <div key={f.q} className="rounded-2xl border bg-white p-6">
              <h3 className="font-semibold">{f.q}</h3>
              <p className="mt-2 text-sm text-slate-700">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
