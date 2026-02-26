import { FaCheck } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function SpeedCard({ plan, active, onClick }) {
  const navigate = useNavigate();

  const handleBook = (e) => {
    e.stopPropagation(); // ✅ prevents triggering card click
    navigate("/customerbookingfrom", {
      state: { name: "Comcast Business" },
    });
  };

  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-pressed={active}
      className={`cursor-pointer text-left rounded-md border bg-white p-5 transition focus:outline-none focus:ring-2 focus:ring-red-600
        ${
          active
            ? "border-red-600 ring-1 ring-red-600"
            : "border-gray-200 hover:shadow"
        }
      `}
    >
      <h3 className="text-sm font-semibold uppercase text-gray-700">
        {plan.title}
      </h3>

      <div className="mt-4 text-center">
        <span className="text-5xl font-bold text-gray-900">
          {plan.download}
        </span>
        <span className="ml-1 text-gray-700">{plan.unit}</span>
      </div>

      <ul className="mt-4 space-y-2 text-sm text-gray-700">
        {plan.bestFor.map((b, i) => (
          <li key={i} className="flex gap-2">
            <FaCheck className="text-red-600 mt-1 shrink-0" />
            <span>{b}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 text-center">
        <button
          onClick={handleBook}
          className="px-6 py-2 rounded-full bg-red-600 text-white hover:bg-red-500 transition"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
