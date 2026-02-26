export default function PriceToggle({ annual, onChange }) {
  return (
    <div className="inline-flex bg-white border rounded-full p-1">
      <button
        onClick={() => onChange(false)}
        className={`px-4 py-1 rounded-full ${
          !annual ? "bg-red-500 text-white" : ""
        }`}
      >
        Monthly
      </button>
      <button
        onClick={() => onChange(true)}
        className={`px-4 py-1 rounded-full ${
          annual ? "bg-red-500 text-white" : ""
        }`}
      >
        Annual
      </button>
    </div>
  );
}
