import { useState } from "react";
import { ALL_PROVIDERS } from "../data/providers";

export default function useProviders() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchProviders = (zip) => {
    // ✅ any 5-digit number is valid
    if (!/^\d{5}$/.test(zip)) {
      alert("Please enter any 5-digit number");
      return;
    }

    setLoading(true);

    // 🔥 NO API — just show all
    setTimeout(() => {
      setResults(ALL_PROVIDERS);
      setLoading(false);
    }, 300); // small delay for UX feel
  };

  return { results, loading, searchProviders };
}
