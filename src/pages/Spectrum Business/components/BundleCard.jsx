import { FaWifi, FaHeadset, FaTv, FaMobileAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function BundleCard({ item }) {
  return (
    <div className=" grid grid-cols-[3fr_1fr] border rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition">
      <div>
        {" "}
        <div className="flex gap-3 text-red-600 text-3xl mb-4">
          <FaWifi />
          {item.title.includes("Phone") && <FaHeadset />}
          {item.title.includes("TV") && <FaTv />}
          {item.title.includes("Mobile") && <FaMobileAlt />}
        </div>
        {item.badge && (
          <span className="inline-block bg-yellow-400 text-xs font-semibold px-2 py-1 rounded mb-2">
            {item.badge}
          </span>
        )}
        <h3 className="text-3xl font-bold">{item.title}</h3>
        <ul className="mt-4 space-y-2 text-md text-gray-700">
          {item.bullets.map((b, i) => (
            <li key={i}>• {b}</li>
          ))}
        </ul>
      </div>

      <div>
        <div className="mt-6">
          <p className="text-gray-600">{item.priceLeft}</p>
          <p className="text-4xl font-bold">
            ${item.price}
            <span className="text-base font-medium">{item.per}</span>
          </p>
        </div>

        <Link
          to="/checkout/spectrum-business"
          className="mt-5 inline-block bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-500"
        >
          Book Now
        </Link>
      </div>
    </div>
  );
}
