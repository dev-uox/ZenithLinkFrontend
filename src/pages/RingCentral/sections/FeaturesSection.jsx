import { HiOutlineSparkles, HiOutlineCog6Tooth } from "react-icons/hi2";

export default function FeaturesSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h3 className="text-3xl sm:text-4xl font-extrabold text-center">
        Features small businesses love
      </h3>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="h-10 w-10 rounded-xl bg-red-100 text-red-600 grid place-items-center">
              <HiOutlineSparkles className="h-5 w-5" />
            </span>
            <h4 className="font-bold text-2xl">Noise removal & AI notes</h4>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            Block background noise and get automatic conversation summaries sent
            to your inbox.
          </p>
          <img
            loading="lazy"
            className="mt-4 rounded-xl border"
            alt="AI notes feature"
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1400&auto=format&fit=crop"
          />
        </div>

        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="h-10 w-10 rounded-xl bg-red-100 text-red-600 grid place-items-center">
              <HiOutlineCog6Tooth className="h-5 w-5" />
            </span>
            <h4 className="font-bold text-2xl">Auto-receptionist</h4>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            Greet callers with professional menus that route calls to the right
            person — every time.
          </p>
          <img
            loading="lazy"
            className="mt-4 rounded-xl border"
            alt="Auto receptionist"
            src="https://vizito.eu/images/blog/company_receptionist.png"
          />
        </div>
      </div>
    </section>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <div className="rounded-2xl border bg-white p-6">
      <div className="text-red-600 text-3xl">{icon}</div>
      <h3 className="mt-3 font-bold text-xl">{title}</h3>
      <p className="text-gray-600 mt-1">{desc}</p>
    </div>
  );
}
