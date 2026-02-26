import { FaCheckCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function PlanCard({ plan, providerName }) {
  const navigate = useNavigate();

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm hover:shadow-md transition">
      
      {/* Promo Badge */}
      {plan.promoBadge && (
        <span className="inline-block mb-3 text-xs bg-red-600 text-white px-3 py-1 rounded-full">
          {plan.promoBadge}
        </span>
      )}

      {/* Title */}
      <h3 className="text-2xl font-bold">{plan.tier}</h3>

      {/* Description */}
      <p className="text-gray-600 text-sm mt-2">
        {plan.desc}
      </p>

      {/* Speeds */}
      <div className="mt-4 grid grid-cols-1 gap-4 text-center">
        <div className="border rounded-lg p-3">
          <p className="text-xs text-gray-500">Download</p>
          <p className="font-bold">{plan.download}</p>
        </div>
        <div className="border rounded-lg p-3">
          <p className="text-xs text-gray-500">Upload</p>
          <p className="font-bold">{plan.upload}</p>
        </div>
      </div>

      {/* Pricing */}
      <div className="mt-5 text-center">
        <p className="text-sm text-gray-500 line-through">
          Was ${plan.was}/mo
        </p>
        <p className="text-4xl font-extrabold text-red-600">
          ${plan.price}
          <span className="text-base text-gray-600 font-normal"> /mo</span>
        </p>
      </div>

      {/* Features */}
      <ul className="mt-5 space-y-2 text-sm">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex gap-2">
            <FaCheckCircle className="text-green-600 mt-1" />
            {feature}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        onClick={() =>
          navigate("/customerbookingfrom", {
            state: {
              provider: providerName,
              plan: plan.tier,
              price: plan.price,
            },
          })
        }
        className="w-full mt-6 bg-red-600 hover:bg-red-500 text-white py-2 rounded-full font-semibold"
      >
        Book Now
      </button>
    </div>
  );
}
