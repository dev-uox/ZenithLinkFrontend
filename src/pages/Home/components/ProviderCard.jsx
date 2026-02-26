export default function ProviderCard({
  logo,
  name,
  speed,
  startingPrice,
  conditions,
  onShowPlans,
  onBook,
}) {
  return (
    <div className="bg-white border rounded-2xl p-4 flex items-center justify-between gap-6 hover:shadow-lg transition">
      
      {/* LEFT: LOGO + NAME */}
      <div className="flex flex-col items-center">
        <img
          src={logo}
          alt={`${name} logo`}
          className="h-40 object-contain"
        />
        <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
      </div>

      {/* DIVIDER */}
      <div className="h-full w-px bg-gray-200" />

      {/* MIDDLE: PLAN DETAILS */}
      <div className="flex-1">
        <p className="text-md font-semibold text-gray-500 mb-1">Plans Starting At</p>

        <p className="text-2xl font-bold text-red-600">
          {startingPrice}
          <span className="text-base font-medium text-red-600">/line</span>
        </p>

        <p className="text-sm text-gray-600 mt-1">{conditions}</p>

        {/* 👇 THIS IS THE KEY */}
        <button
          onClick={onShowPlans}
          className="mt-2 text-md mt-10 text-blue-600 hover:underline"
        >
          See more details…
        </button>
      </div>

      {/* DIVIDER */}
      <div className="h-full w-px bg-gray-200" />

      {/* RIGHT: CTA */}
      <div>
        <button
          onClick={onBook}
          className="px-6 py-2 rounded-full border border-red-600 text-red-600 font-semibold hover:bg-red-600 hover:text-white transition"
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
}
