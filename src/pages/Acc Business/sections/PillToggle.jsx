export default function PillToggle({ value, onChange }) {
  return (
    <div className="inline-flex rounded-full border p-1">
      <button
        onClick={() => onChange(true)}
        className={`px-4 py-1 rounded-full ${value ? "bg-blue-700 text-white" : ""}`}
      >
        With Wireless
      </button>
      <button
        onClick={() => onChange(false)}
        className={`px-4 py-1 rounded-full ${!value ? "bg-blue-700 text-white" : ""}`}
      >
        Without Wireless
      </button>
    </div>
  );
}
