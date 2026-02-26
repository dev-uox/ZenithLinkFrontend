import { FaCheck } from "react-icons/fa";

export default function CheckItem({ children }) {
  return (
    <li className="flex items-center gap-2 text-sm">
      <FaCheck className="text-emerald-600 shrink-0" />
      {children}
    </li>
  );
}