import { VALUE_TILES } from "../data/valueTiles";

export default function ValueTilesSection() {
  return (
    <section className="py-16 bg-white">
      <div className="grid gap-6 max-w-7xl mx-auto px-6 md:grid-cols-3">
        {VALUE_TILES.map((t) => {
          const Icon = t.icon;

          return (
            <div
              key={t.title}
              className="border p-10 rounded-xl text-center hover:shadow-md transition"
            >
              <Icon className="text-5xl text-red-700 mx-auto" />
              <h4 className="mt-3 text-2xl font-semibold">{t.title}</h4>
              <p className="mt-1 text-gray-600">{t.copy}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
