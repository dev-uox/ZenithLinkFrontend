import { FaCheckCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function PlanCard({ plan }) {
  const navigate = useNavigate();

  return (
    <div className="border rounded-2xl p-6 bg-gray-50 hover:shadow-md">
      {plan.promo && (
        <span className="bg-red-600 text-white text-xs px-2 py-1 rounded">
          {plan.promo}
        </span>
      )}

      <h3 className="mt-3 text-xl font-bold">{plan.tier}</h3>
      <p className="text-gray-600 mt-2">{plan.desc}</p>

      <p className="mt-4 text-4xl font-extrabold">${plan.price}/mo</p>

      <ul className="mt-4 space-y-2">
        {plan.features.map((f, i) => (
          <li key={i} className="flex gap-2">
            <FaCheckCircle className="text-green-600 mt-1" /> {f}
          </li>
        ))}
      </ul>

      <button
        onClick={() =>
          navigate("/customerbookingfrom", { state: { name: "AT&T Business" } })
        }
        className="mt-5 w-full bg-red-700 text-white py-2 rounded-full"
      >
        Book Plan
      </button>
    </div>
  );
}
