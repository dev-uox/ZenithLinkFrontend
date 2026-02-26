import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function ZipLookupSection() {
  const [zip, setZip] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (!/^\d{5}$/.test(zip)) {
      setError("Enter valid 5-digit ZIP");
      return;
    }
    setError("");
    setResult(zip);
  };

  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto text-center px-4">
        <h2 className="text-2xl font-semibold">Check availability by ZIP</h2>

        <form onSubmit={submit} className="mt-6 flex rounded-lg overflow-hidden bg-white border">
          <input
            value={zip}
            onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
            className="flex-1 px-4 py-3 outline-none"
            placeholder="ZIP code"
          />
          <button className="px-5 bg-blue-700 text-white">
            <FaSearch />
          </button>
        </form>

        {error && <p className="text-red-600 mt-2">{error}</p>}

        {result && (
          <div className="mt-6 text-green-600 font-semibold">
            ACC Business available in {result}
            <div className="mt-4">
              <button
                onClick={() =>
                  navigate("/customerbookingfrom", { state: { name: "ACC Business" } })
                }
                className="px-6 py-2 border border-blue-700 rounded-full hover:bg-blue-700 hover:text-white"
              >
                Book Now
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
