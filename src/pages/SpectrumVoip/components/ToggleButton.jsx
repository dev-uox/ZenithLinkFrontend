export default function ToggleButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`px-5 py-2 rounded-full border font-semibold transition ${
        active ? "bg-sky-700 text-white" : "bg-white hover:bg-slate-50"
      }`}
    >
      {children}
    </button>
  );
}