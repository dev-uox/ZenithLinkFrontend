export default function SolutionRow({ s, index }) {
  const imgFirst = index % 2 === 0;

  return (
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <img
        src={s.image}
        alt={s.title}
        className={`rounded-xl ${imgFirst ? "" : "md:order-2"}`}
      />

      <div className={imgFirst ? "" : "md:order-1"}>
        <p className="text-xs uppercase tracking-widest text-gray-500">
          {s.eyebrow}
        </p>
        <h3 className="text-3xl font-semibold mt-2">{s.title}</h3>
        <p className="mt-3 text-gray-600">{s.copy}</p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          {s.items.map((it) => (
            <div key={it.label} className="border rounded-md p-3">
              <p className="text-xs text-gray-500">{it.caption}</p>
              <p className="font-semibold">{it.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
