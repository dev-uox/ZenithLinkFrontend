import React from "react";

export default function PillToggle({ value, onChange, onLabel, offLabel }) {
  return (
    <div className="inline-flex rounded-full border p-1 bg-white shadow-sm">
      <button
        onClick={() => onChange(true)}
        className={`px-4 py-1.5 rounded-full text-sm font-semibold transition ${
          value ? "bg-blue-700 text-white" : "text-gray-700"
        }`}
      >
        {onLabel}
      </button>
      <button
        onClick={() => onChange(false)}
        className={`px-4 py-1.5 rounded-full text-sm font-semibold transition ${
          !value ? "bg-blue-700 text-white" : "text-gray-700"
        }`}
      >
        {offLabel}
      </button>
    </div>
  );
}
