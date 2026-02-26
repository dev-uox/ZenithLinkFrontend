import { FaCheck } from "react-icons/fa";

export default function ComparisonSection() {
  const rows = [
    { label: "Fastest speed available", value: "Up to 5 GIG" },
    { label: "Symmetrical upload/download", check: true },
    { label: "No annual contracts", check: true },
    { label: "No data caps", check: true },
    { label: "Free installation", check: true },
  ];

  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-extrabold text-center">
          The choice is simple
        </h2>
        <p className="text-center text-gray-600 mt-2">
          See how the competition stacks up — features compared at a glance.
        </p>
        <div className="mt-6">
          <ComparisonTable />
        </div>
      </div>
    </section>
  );
  function ComparisonTable() {
    const cols = [
      { key: "att", label: "AT&T Business Fiber®", isPrimary: true },
    ];

    const rows = [
      {
        feature: "Fastest broadband speed tier",
        att: "5 GIG\u00B2\n(Ltd. avail/areas)",
      },
      { feature: "100% symmetrical fiber network", att: true },
      { feature: "Upload as fast as downloads", att: true },
      { feature: "No annual contract", att: true },
      { feature: "No additional equipment fees for Wi-Fi service", att: true },
      { feature: "No data caps", att: true },
      {
        feature: "Free installation",
        att: { check: true, note: "With online orders only" },
      },
    ];

    const renderCell = (val, isPrimary) => {
      if (val === true)
        return (
          <FaCheck
            className={`mx-auto ${
              isPrimary ? "text-red-700" : "text-gray-700"
            }`}
          />
        );
      if (!val) return null;
      if (typeof val === "object") {
        return (
          <div className="text-center">
            {val.check && (
              <FaCheck
                className={`mx-auto ${
                  isPrimary ? "text-red-700" : "text-gray-700"
                }`}
              />
            )}
            {val.note && (
              <div className="mt-1 whitespace-pre-line text-[12px] text-gray-600">
                {val.note}
              </div>
            )}
          </div>
        );
      }
      return (
        <div className="whitespace-pre-line text-center text-gray-800 font-semibold">
          {val}
        </div>
      );
    };

    return (
      <div className="rounded-xl border bg-white overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr>
              <th className="py-4 px-4 text-left font-semibold bg-white"></th>
              {cols.map((c) => (
                <th
                  key={c.key}
                  className={`py-4 px-4 font-semibold ${
                    c.isPrimary
                      ? "bg-red-800 text-white"
                      : "bg-gray-50 text-gray-800"
                  }`}
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.feature} className="odd:bg-white even:bg-gray-50/60">
                <td className="py-4 px-4 text-gray-800 align-top">
                  {r.feature}
                </td>
                {cols.map((c) => (
                  <td key={c.key} className="py-4 px-4 align-top">
                    {renderCell(r[c.key], c.isPrimary)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="px-4 py-3 text-[11px] text-gray-500">
          ² Competitor comparison based on publicly available data as of May 22,
          2025.
        </p>
      </div>
    );
  }
}
