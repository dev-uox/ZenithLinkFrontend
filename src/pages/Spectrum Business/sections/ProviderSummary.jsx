import { useNavigate } from "react-router-dom";
import ProviderCard from "../../Home/components/ProviderCard";
import spectrumLogo from "../../../assets/providerImages/spectrum.png";

export default function ProviderSummary({ onShowPlans }) {
  const navigate = useNavigate();

  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-6">
        <ProviderCard
          logo={spectrumLogo}
          name="Spectrum Business"
          startingPrice="$39.99"
          conditions="when bundled. Taxes extra."
          onShowPlans={onShowPlans}
          onBook={() =>
            navigate("/customerbookingfrom", {
              state: { name: "Spectrum Business" },
            })
          }
        />
      </div>
    </section>
  );
}
