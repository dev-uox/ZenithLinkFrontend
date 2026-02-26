export default function CapabilityCard({ icon, title }) {
  return (
    <div className="rounded-2xl border p-5 bg-slate-50 hover:bg-slate-100 transition">
      <div className="inline-flex w-10 h-10 items-center justify-center rounded-lg bg-white border">
        {icon}
      </div>
      <p className="mt-3 font-medium">{title}</p>
    </div>
  );
}