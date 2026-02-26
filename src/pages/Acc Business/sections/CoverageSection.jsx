export default function CoverageSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
        <img
          src="https://images.unsplash.com/photo-1552083375-1447ce886485?q=80&w=1600"
          alt="Coverage map"
          className="rounded-2xl h-72 w-full object-cover"
        />

        <div>
          <h3 className="text-2xl font-bold">
            Our fiber coverage is expanding
          </h3>
          <p className="mt-2 text-gray-600">
            ACC Business Fiber is reaching more locations nationwide. Check your
            ZIP to see if service is available at your address.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="mt-4 px-5 py-2 rounded-full bg-blue-700 text-white font-semibold hover:bg-blue-800"
          >
            Check availability
          </button>
        </div>
      </div>
    </section>
  );
}
