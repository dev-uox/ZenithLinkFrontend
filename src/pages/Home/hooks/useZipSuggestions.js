import { useRef, useState } from "react";

export default function useZipSuggestions() {
  const [suggestions, setSuggestions] = useState([]);
  const timer = useRef(null);

  const fetchSuggestions = (zip) => {
    if (timer.current) clearTimeout(timer.current);

    timer.current = setTimeout(async () => {
      if (!/^\d{5}$/.test(zip)) {
        setSuggestions([]);
        return;
      }
      try {
        const res = await fetch(`https://api.zippopotam.us/us/${zip}`);
        const data = await res.json();
        setSuggestions(
          (data.places || []).map(p => ({
            zip: data["post code"],
            city: p["place name"],
            state: p["state abbreviation"],
          }))
        );
      } catch {
        setSuggestions([]);
      }
    }, 250);
  };

  return { suggestions, fetchSuggestions };
}
