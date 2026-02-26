export default function FeatureCard({ icon, title, desc }) {
  return (
    <div className="rounded-2xl bg-white shadow-sm border p-6 text-center">
      <div className="mx-auto mb-3 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-sky-50">
        {icon}
      </div>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-slate-600 mt-2">{desc}</p>
    </div>
  );
}