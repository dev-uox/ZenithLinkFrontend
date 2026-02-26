import React from "react";

export default function SectionHeading({ eyebrow, title, subtitle, center = true }) {
  return (
    <div className={center ? "text-center py-10" : "py-10"}>
      {eyebrow && (
        <p className="text-xs tracking-widest font-semibold text-gray-500 uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-1 text-2xl md:text-4xl font-bold text-gray-900">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
