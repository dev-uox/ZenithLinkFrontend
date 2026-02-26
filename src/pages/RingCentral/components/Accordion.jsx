import { useState } from "react";

export default function Accordion({ items }) {
  const [open, setOpen] = useState(null);

  return items.map((it, i) => (
    <div key={it.q} className="border-b">
      <button
        className="w-full py-4 font-semibold flex justify-between"
        onClick={() => setOpen(open === i ? null : i)}
      >
        {it.q}
        <span>{open === i ? "-" : "+"}</span>
      </button>
      {open === i && <p className="pb-4 text-gray-600">{it.a}</p>}
    </div>
  ));
}
