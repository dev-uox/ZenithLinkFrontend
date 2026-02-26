import { useEffect, useState } from "react";
import { PROVIDER_DETAILS } from "../../../data/PROVIDER_DETAILS";
import { TiTick } from "react-icons/ti";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function ProviderPlansModal({ provider, onClose }) {
  const providerData = PROVIDER_DETAILS.find((p) => p.name === provider.name);

  const [page, setPage] = useState(0);
  const [perPage, setPerPage] = useState(3);

  /* 🔁 Responsive cards per page */
  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setPerPage(1);
      else if (window.innerWidth < 1024) setPerPage(2);
      else setPerPage(3);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  if (!providerData || !providerData.plans?.length) {
    return (
      <ModalWrapper onClose={onClose}>
        <h2 className="text-xl font-bold">{provider?.name}</h2>
        <p className="text-gray-600 mt-2">No plans available.</p>
      </ModalWrapper>
    );
  }

  const plans = providerData.plans;
  const totalPages = Math.ceil(plans.length / perPage);

  const prev = () => setPage((p) => Math.max(0, p - 1));
  const next = () => setPage((p) => Math.min(totalPages - 1, p + 1));

  return (
    <ModalWrapper onClose={onClose}>
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">{providerData.name} Plans</h2>
        <button onClick={onClose} className="text-2xl">
          ×
        </button>
      </div>

      {/* Slider */}
      {/* Slider */}
      <div className="relative overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${page * 100}%)`,
          }}
        >
          {Array.from({ length: totalPages }).map((_, pageIndex) => (
            <div key={pageIndex} className="min-w-full flex gap-4 px-2">
              {plans
                .slice(pageIndex * perPage, pageIndex * perPage + perPage)
                .map((plan, i) => (
                  <div
                    key={i}
                    className="flex-1 border rounded-xl p-4 flex flex-col"
                  >
                    {/* TITLE */}
                    <h3 className="text-lg font-bold mb-1">{plan.title}</h3>

                    {/* PRICING */}
                    <div className="mb-2">
                      {plan.oldPrice && (
                        <span className="line-through text-sm text-gray-400 mr-2">
                          {plan.oldPrice}
                        </span>
                      )}
                      <span className="text-xl font-bold text-red-600">
                        {plan.price}
                      </span>
                      {plan.billing && (
                        <div className="text-xs text-gray-500">
                          {plan.billing}
                        </div>
                      )}
                    </div>

                    {/* DESCRIPTION */}
                    {plan.description && (
                      <p className="text-sm text-gray-600 mb-3">
                        {plan.description}
                      </p>
                    )}

                    {/* PLAN DETAILS */}
                    <ul className="space-y-1 mb-4 text-sm">
                      {plan.details?.map((d, idx) => (
                        <li key={idx} className="flex gap-2">
                          <TiTick className="text-green-600 mt-1" />
                          {d}
                        </li>
                      ))}
                    </ul>

                    {/* PROVIDER FEATURES (shared) */}
                    {providerData.features?.length > 0 && (
                      <div className="mt-4 bg-gray-50 rounded-xl p-4">
                        <h4 className="font-bold mb-2">Features</h4>
                        <ul className="space-y-1 text-sm">
                          {providerData.features.map((f, i) => (
                            <li key={i} className="flex gap-2">
                              <TiTick className="text-green-600" />
                              {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* CTA */}
                    <button className="mt-auto w-full py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700">
                      Book This Plan
                    </button>
                  </div>
                ))}
            </div>
          ))}
        </div>

        {/* Arrows */}
        {totalPages > 1 && (
          <>
            <button
              onClick={prev}
              disabled={page === 0}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white shadow p-3 rounded-full disabled:opacity-40"
            >
              <FaChevronLeft />
            </button>

            <button
              onClick={next}
              disabled={page === totalPages - 1}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white shadow p-3 rounded-full disabled:opacity-40"
            >
              <FaChevronRight />
            </button>
          </>
        )}
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i)}
            className={`h-2 w-2 rounded-full ${
              page === i ? "bg-red-600" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </ModalWrapper>
  );
}

/* ---------------- MODAL WRAPPER ---------------- */

function ModalWrapper({ children, onClose }) {
  return (
    <div
      className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center px-4"
      onClick={onClose}
    >
      <div
        className="bg-white max-w-5xl w-full rounded-xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
