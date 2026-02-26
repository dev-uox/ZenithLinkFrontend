import React from "react";
import { FaCheckCircle } from "react-icons/fa";

export default function ComparisonRow({ label, value }) {
  return (
    <tr className="odd:bg-white even:bg-gray-50">
      <td className="py-3 px-4">{label}</td>
      <td className="py-3 px-4 text-center">
        {value === true ? (
          <FaCheckCircle className="mx-auto text-blue-700" />
        ) : (
          <span className="font-semibold">{value}</span>
        )}
      </td>
    </tr>
  );
}
