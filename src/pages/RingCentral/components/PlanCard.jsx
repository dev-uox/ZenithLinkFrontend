import { HiOutlineCheckCircle } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";

export default function PlanCard({ plan, annual }) {
  const price = annual ? plan.annual : plan.monthly;
  const navigate = useNavigate();

  return (
    <div className={`rounded-2xl border p-6 bg-white ${plan.popular && "border-red-500"}`}>
      {plan.popular && (
        <span className="text-xs bg-red-500 text-white px-3 py-1 rounded-full">
          Most popular
        </span>
      )}

      <h3 className="mt-2 text-xl font-bold">{plan.name}</h3>
      <p className="text-gray-600">{plan.blurb}</p>

      <div className="mt-4 text-4xl font-extrabold">${price}</div>

      <ul className="mt-4 space-y-2">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-2">
            <HiOutlineCheckCircle className="text-red-500 mt-1" />
            {f}
          </li>
        ))}
      </ul>

      <button
        onClick={() =>
          navigate("/customerbookingfrom", { state: { name: "RingCentral" } })
        }
        className="mt-5 bg-red-600 text-white px-6 py-2 rounded-full"
      >
        Book Now
      </button>
    </div>
  );
}
