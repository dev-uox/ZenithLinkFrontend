export default function CTASection() {
  return (
    <section className="py-14 text-center">
      <h3 className="text-3xl font-extrabold">Ready to move?</h3>
      <p className="mt-2 text-slate-700">
        Get live pricing or a quick demo with our team.
      </p>

      <div className="mt-6 flex justify-center gap-3">
        <a
          href="tel:18557442407"
          className="rounded-full bg-sky-700 text-white px-6 py-3 font-semibold"
        >
          Call 1-855-744-2407
        </a>
        <a
          href="#pricing"
          className="rounded-full border px-6 py-3 font-semibold"
        >
          View Pricing
        </a>
      </div>
    </section>
  );
}
