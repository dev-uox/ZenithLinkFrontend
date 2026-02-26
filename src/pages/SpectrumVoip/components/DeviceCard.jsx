export default function DeviceCard({ img, label }) {
  return (
    <article className="rounded-2xl overflow-hidden bg-white border shadow-sm">
      <div className="aspect-[4/3] overflow-hidden">
        <img src={img} alt={label} className="w-full h-full object-cover" />
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-extrabold">{label}</h3>
      </div>
    </article>
  );
}