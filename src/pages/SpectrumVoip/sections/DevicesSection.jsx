import { DEVICES } from "../data/devices";

export default function DevicesSection() {
  return (
    <section className="py-14 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-extrabold text-center">
          Connect from any device
        </h2>

        <div className="mt-10 grid lg:grid-cols-3 gap-8">
          {DEVICES.map((d) => (
            <article
              key={d.label}
              className="rounded-2xl overflow-hidden border bg-white"
            >
              <img
                src={d.img}
                alt={d.label}
                className="h-56 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold">{d.label}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
