export default function LearnMoreSection() {
  return (
     
      <section className="py-12" aria-labelledby="learn-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
          <img
            src="https://img.freepik.com/free-photo/lady-browsing-laptop-table_23-2147953167.jpg"
            alt="Learn more resources"
            className="h-64 md:h-96 w-full object-cover rounded-xl"
            loading="lazy"
            decoding="async"
          />
          <aside>
            <h3 id="learn-heading" className="text-3xl md:text-5xl font-semibold">
              Learn More About Launching Your Business
            </h3>
            <p className="text-gray-600 mt-3">
              Explore a library of free resources and tools built for new businesses.
            </p>
            <button
              type="button"
              className="mt-5 px-4 py-2 border border-red-700 text-red-700 rounded-full hover:bg-red-700 hover:text-white transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
              aria-label="Explore resources"
            >
              Explore resources
            </button>
          </aside>
        </div>
      </section>
  );
}
