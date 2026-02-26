import { useState } from "react";
import { FaSearch } from "react-icons/fa";

export default function ZipSearch() {
  const [zip, setZip] = useState("");

  const handleSearch = () => {
    if (!/^\d{5}$/.test(zip)) {
      alert("Enter a valid 5-digit ZIP");
      return;
    }
    window.dispatchEvent(new CustomEvent("ZIP_SEARCH", { detail: zip }));
  };

  return (
    <div className="flex gap-3">
      <input
        value={zip}
        onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))}
        placeholder="Enter ZIP code"
        maxLength={5}
        className="flex-1 px-4 py-3 border rounded-lg"
      />
      <button
        onClick={handleSearch}
        className="bg-red-600 text-white px-6 rounded-lg flex items-center gap-2"
      >
        <FaSearch /> Search
      </button>
    </div>
  );
}
