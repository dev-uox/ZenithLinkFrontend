export default function WirelessToggle({ value, onChange }) {
  return (
    <div className="inline-flex border rounded-full p-1">
      <button
        onClick={() => onChange(true)}
        className={`px-4 py-1 rounded-full ${value ? "bg-red-700 text-white" : ""}`}
      >
        With wireless
      </button>
      <button
        onClick={() => onChange(false)}
        className={`px-4 py-1 rounded-full ${!value ? "bg-red-700 text-white" : ""}`}
      >
        Without wireless
      </button>
    </div>
  );
}
