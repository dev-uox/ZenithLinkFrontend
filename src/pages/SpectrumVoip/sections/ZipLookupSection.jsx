import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function ZipLookupSection() {
  const [zip, setZip] = useState("");
  const [ok, setOk] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (!/^\d{5}$/.test(zip)) {
      setError("Enter valid 5-digit ZIP");
      return;
    }
    setError("");
    setOk(true);
  };

  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-xl mx-auto text-center px-4">
        <h2 className="text-3xl font-semibold">
          Check availability by ZIP code
        </h2>

        <form onSubmit={submit} className="mt-6 flex border bg-white rounded-lg">
          <input
            value={zip}
            onChange={(e) =>
              setZip(e.target.value.replace(/\D/g, "").slice(0, 5))
            }
            placeholder="Enter ZIP code"
            className="flex-1 px-4 py-3 outline-none"
          />
          <button className="px-5 bg-sky-700 text-white">
            <FaSearch />
          </button>
        </form>

        {error && <p className="mt-2 text-red-600">{error}</p>}

        {ok && (
          <div className="mt-6 text-green-600">
            Service available in {zip}
            <div className="mt-4">
              <button
                onClick={() =>
                  navigate("/customerbookingfrom", {
                    state: { name: "Spectrum VoIP" },
                  })
                }
                className="px-6 py-2 border rounded-full"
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
