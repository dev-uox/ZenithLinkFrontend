// src/pages/SpectrumVoIP/sections/CapabilitiesSection.jsx
import {
  FaCloud,
  FaShieldAlt,
  FaLaptop,
  FaPuzzlePiece,
} from "react-icons/fa";

const CAPABILITIES = [
  {
    icon: <FaCloud className="h-6 w-6 text-slate-600" />,
    title: "Seamless communication",
  },
  {
    icon: <FaShieldAlt className="h-6 w-6 text-slate-600" />,
    title: "Secure & reliable operations",
  },
  {
    icon: <FaLaptop className="h-6 w-6 text-slate-600" />,
    title: "Work from anywhere",
  },
  {
    icon: <FaPuzzlePiece className="h-6 w-6 text-slate-600" />,
    title: "Easy business integrations",
  },
];

export default function CapabilitiesSection() {
  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAPABILITIES.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border p-5 bg-slate-50 hover:bg-slate-100 transition"
            >
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white border">
                {c.icon}
              </div>
              <p className="mt-3 font-medium text-slate-800">
                {c.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
