import { FaPhoneAlt } from "react-icons/fa";

const PHONE = "1-855-744-2407";

export default function FloatingCTA() {
  return (
    <a
      href={`tel:${PHONE.replaceAll("-", "")}`}
      className="fixed bottom-6 right-6 bg-red-600 text-white px-5 py-3 rounded-full shadow-lg flex gap-2 items-center animate-pulse"
    >
      <FaPhoneAlt /> Call Now
    </a>
  );
}
