import { MdDone } from "react-icons/md";
import { useState } from "react";
import { FaSearch } from "react-icons/fa";

export default function ZipChecker() {
  const [zip, setZip] = useState("");
  const [available, setAvailable] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (/^\d{5}$/.test(zip)) setAvailable(true);
  };

  return (
    <section className="bg-gray-50 py-10 text-center space-y-6">
      <h1 className="text-3xl font-semibold text-gray-600">
        Check availability by ZIP code
      </h1>
      <form
        onSubmit={submit}
        className="max-w-xl mx-auto bg-white border rounded flex"
      >
        <input
          value={zip}
          onChange={(e) =>
            setZip(e.target.value.replace(/\D/g, "").slice(0, 5))
          }
          placeholder="Enter ZIP code"
          className="flex-1 p-4 outline-none"
        />
        <button className="px-6 bg-red-700 text-white">
          <FaSearch />
        </button>
      </form>

      {available && (
        <p className="text-center mt-4  font-semibold">
          <h1 className="flex items-center text-2xl  justify-center text-green-600">
            <MdDone /> Spectrum Business available in {zip}

          </h1>
          <button className="border border-gray-600 hover:bg-gray-600 hover:text-white rounded-full px-5 py-2 m-4">Book Now</button>
        </p>
      )}
    </section>
  );
}
