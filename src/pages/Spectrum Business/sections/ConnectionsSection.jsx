import { connections } from "../data/connections";

export default function ConnectionsSection() {
  const handleClick = (action) => {
    window.dispatchEvent(
      new CustomEvent("CONNECTION_SELECTED", { detail: action })
    );
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          {connections.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                onClick={() => handleClick(item.action)}
                className="cursor-pointer text-center border rounded-xl p-6 hover:shadow-xl transition"
              >
                <Icon className="text-red-600 text-6xl mx-auto mb-4" />

                <h3 className="text-xl font-bold mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-sm">
                  {item.text}
                </p>

                <button className="mt-4 text-red-600 font-semibold">
                  View Plans →
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
