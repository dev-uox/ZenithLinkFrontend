// src/pages/SpectrumVoIP/sections/PricingSection.jsx
import { useState } from "react";
import { FaCheck } from "react-icons/fa";
import Telephone from "../../../assets/Telephone.png";
import { useNavigate } from "react-router-dom";

export default function PricingSection() {
  const [term, setTerm] = useState("contract"); // contract | mtm
  const [bundle, setBundle] = useState(true);

  const price = term === "contract" ? 19.95 : 24.95;
  const navigate = useNavigate();

  const handleBook = () => {
    navigate("/customerbookingfrom", {
      state: { name: "Spectrum VoIP" },
    });
  };

  return (
    <section id="pricing" className="py-14 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center">
          Simple, transparent pricing
        </h2>

        {/* Toggles */}
        <div className="mt-6 flex justify-center gap-6">
          <button
            onClick={() => setTerm("contract")}
            className={`px-5 py-2 rounded-full border font-semibold ${
              term === "contract"
                ? "bg-sky-700 text-white"
                : "bg-white"
            }`}
          >
            Contract
          </button>

          <button
            onClick={() => setTerm("mtm")}
            className={`px-5 py-2 rounded-full border font-semibold ${
              term === "mtm"
                ? "bg-sky-700 text-white"
                : "bg-white"
            }`}
          >
            Month-to-Month
          </button>

          <label className="inline-flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={bundle}
              onChange={() => setBundle((v) => !v)}
              className="accent-sky-700"
            />
            Bundle & Save
          </label>
        </div>

        {/* Cards */}
        <div className="mt-10 grid md:grid-cols-[1.1fr_1fr] gap-8">
          {/* Main pricing card */}
          <article className="rounded-2xl border bg-white shadow-sm p-6">
            <div className="flex gap-4">
              <img
                src={Telephone}
                alt="Spectrum VoIP phone"
                className="hidden sm:block w-24 rounded-lg"
              />

              <div className="flex-1">
                <p className="text-xs tracking-widest text-slate-500">
                  BUSINESS HOSTED VOIP
                </p>

                <h3 className="text-3xl font-extrabold text-gray-800">
                  ${price.toFixed(2)}
                  <span className="text-base font-semibold">
                    {" "}
                    / user
                  </span>
                </h3>

                <p className="text-xs text-slate-500 mt-1">
                  *Price varies by term, volume & features
                </p>

                <div className="mt-4 grid sm:grid-cols-2 gap-3 text-sm">
                  <div className="border rounded-lg p-3 bg-slate-50">
                    <p className="text-xs text-slate-500">Term</p>
                    <p className="font-semibold capitalize">{term}</p>
                  </div>

                  <div className="border rounded-lg p-3 bg-slate-50">
                    <p className="text-xs text-slate-500">Setup</p>
                    <p className="font-semibold">
                      {term === "contract"
                        ? "No upfront cost"
                        : "Equipment may apply"}
                    </p>
                  </div>
                </div>

                {/* Bundle box */}
                <div className="mt-5 border rounded-xl overflow-hidden">
                  <div
                    className={`px-4 py-3 font-semibold ${
                      bundle
                        ? "bg-sky-700 text-white"
                        : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    Bundle & Save
                  </div>

                  <div className="p-4 text-sm bg-white">
                    {bundle ? (
                      <ul className="grid sm:grid-cols-2 gap-2">
                        {[
                          "Business texting",
                          "Faxing",
                          "Call center",
                          "Failover",
                          "Emergency lines",
                        ].map((i) => (
                          <li
                            key={i}
                            className="flex items-center gap-2"
                          >
                            <FaCheck className="text-emerald-600" />
                            {i}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-slate-600">
                        Enable bundle to unlock premium features.
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5 text-center">
                  <button
                    onClick={handleBook}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-2 rounded-full font-semibold"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </article>

          {/* Included list */}
          <article className="rounded-2xl border bg-white p-6">
            <h4 className="font-bold text-lg">What’s included</h4>

            <ul className="mt-4 space-y-2 text-sm">
              {[
                "Unlimited domestic calling",
                "Auto attendant & IVR",
                "Voicemail to email/text",
                "Queues & analytics",
                "Desktop & mobile apps",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <FaCheck className="text-emerald-600" />
                  {f}
                </li>
              ))}
            </ul>

            <h4 className="mt-6 font-bold text-lg">Popular add-ons</h4>

            <ul className="mt-3 space-y-2 text-sm">
              {[
                "International calling",
                "Toll-free numbers",
                "Call center licenses",
                "SD-WAN / LTE failover",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <FaCheck className="text-emerald-600" />
                  {f}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
