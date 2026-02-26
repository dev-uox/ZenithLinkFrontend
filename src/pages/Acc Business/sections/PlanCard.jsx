import { FaCheckCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function PlanCard({ plan, price, open, toggle }) {
  const navigate = useNavigate();

  return (
    <div className="border rounded-xl p-5 bg-white shadow-sm">
      <h3 className="text-xl font-bold">{plan.tier}</h3>
      <p className="text-gray-600 mt-1">{plan.desc}</p>

      <div className="mt-4 text-3xl font-extrabold">${price}/mo</div>

      <button
        onClick={() =>
          navigate("/customerbookingfrom", { state: { name: "ACC Business" } })
        }
        className="mt-4 bg-red-600 text-white px-6 py-2 rounded-full"
      >
        Book Now
      </button>

      <button onClick={toggle} className="mt-3 font-semibold text-sm">
        See features
      </button>

      {open && (
        <ul className="mt-3 space-y-2 text-sm">
          {plan.features.map((f) => (
            <li key={f} className="flex gap-2">
              <FaCheckCircle className="text-green-600" /> {f}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
