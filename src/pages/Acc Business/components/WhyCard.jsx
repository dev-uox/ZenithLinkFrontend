import React from "react";

export default function WhyCard({ icon, title, copy }) {
  return (
    <div className="rounded-2xl bg-white border p-6 text-center">
      <div className="grid place-items-center">{icon}</div>
      <h3 className="mt-3 font-bold text-lg">{title}</h3>
      <p className="text-gray-600 mt-1 text-sm">{copy}</p>
    </div>
  );
}
