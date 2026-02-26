import attcoverage from "../../../assets/images/attcovergae.png";

export default function CoverageSection() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-[1.3fr_1fr] gap-10 items-center">
        <img
          src={attcoverage}
          alt="AT&T Business Fiber coverage map"
          className="w-full h-[320px] md:h-[450px] object-contain"
        />

        <div>
          <h3 className="text-3xl md:text-5xl font-extrabold leading-tight">
            Our fiber coverage is expanding
          </h3>
          <p className="mt-4 text-gray-700 max-w-xl">
            We’re bringing fiber-fast business internet to more locations every
            day. Check availability in your area.
          </p>
          <p className="mt-3 text-[12px] text-gray-500">
            Limited availability in select areas.
          </p>
        </div>
      </div>
    </section>
  );
}
