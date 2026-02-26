import { PROVIDER_META } from "../../../data/PROVIDER_META";
import { PROVIDER_DETAILS } from "../../../data/PROVIDER_DETAILS";

export const ALL_PROVIDERS = PROVIDER_DETAILS.map((p) => {
  const meta = PROVIDER_META[p.name?.toLowerCase()] || {};

  return {
    name: p.name,
    logo: meta.logo || "",
    startingPrice: meta.startingPrice || "$29.99",
    speed: meta.speed || "Up to 1 Gig",
    plans: p.plans || [],

    
  };
});
