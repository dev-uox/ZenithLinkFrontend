import { useEffect, useState } from "react";
import ProviderCard from "../components/ProviderCard";
import ProviderPlansModal from "../components/ProviderPlansModal";
import { PROVIDER_META } from "../../../data/PROVIDER_META";
import { PROVIDER_DETAILS } from "../../../data/PROVIDER_DETAILS";

export default function ResultsSection() {
  const [show, setShow] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState(null);

  useEffect(() => {
    const handler = () => setShow(true);
    window.addEventListener("ZIP_SEARCH", handler);
    return () => window.removeEventListener("ZIP_SEARCH", handler);
  }, []);

  if (!show) return null;

  const providers = Object.entries(PROVIDER_META).map(([id, data]) => ({
    id,
    ...data,
  }));

  const openPlans = (providerId) => {
    const meta = PROVIDER_META[providerId];
    const details = PROVIDER_DETAILS.find(
      (p) => p.id === providerId || p.name === meta.name
    );

    if (!details) {
      console.warn("No provider details found for:", providerId);
      setSelectedProvider(meta); // fallback
      return;
    }

    // ✅ MERGED PROVIDER OBJECT (HAS PLANS)
    setSelectedProvider({
      ...meta,
      ...details,
    });
  };

  return (
    <>
      <section className="py-10 bg-white">
        <div className="max-w-4xl mx-auto grid gap-6 px-4">
          {providers.map((p) => (
            <ProviderCard
              key={p.id}
              {...p}
              onShowPlans={() => openPlans(p.id)}
              onBook={() => console.log("Book", p.name)}
            />
          ))}
        </div>
      </section>

      {selectedProvider && (
        <ProviderPlansModal
          provider={selectedProvider}
          onClose={() => setSelectedProvider(null)}
        />
      )}
    </>
  );
}
