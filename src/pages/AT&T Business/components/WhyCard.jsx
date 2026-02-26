export default function WhyCard({ w }) {
  return (
    <div className="rounded-xl flex flex-col items-center text-center p-6 bg-white border border-gray-200 shadow-sm hover:shadow-md transition">
      {/* Icon */}
      <div className="mb-4">
        {w.icon}
      </div>

      {/* Title */}
      <h3 className="font-semibold text-xl md:text-2xl text-gray-900">
        {w.title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 text-sm md:text-base mt-2 max-w-xs">
        {w.copy}
      </p>
    </div>
  );
}
