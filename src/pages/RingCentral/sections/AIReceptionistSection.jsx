import { HiOutlineCheckCircle } from "react-icons/hi2";

export default function AIReceptionistSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-2 gap-16 items-center">
      <div className="flex flex-col gap-4">
        <span className="text-xl font-semibold text-red-600">
          Hello, AI Receptionist.
        </span>
        <h3 className="mt-1 text-4xl sm:text-5xl font-extrabold">
          Smarter inbound calls — without extra headcount
        </h3>
        <p className="mt-2 text-gray-700 text-lg sm:text-xl">
          Give every caller a VIP experience. IVR menus and directory lookup
          route people instantly, whether you’re in the office or on the go.
        </p>
        <ul className="mt-3 space-y-2 text-base sm:text-lg">
          {[
            "Custom greetings",
            "Time-of-day routing",
            "Dial-by-name directory",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <HiOutlineCheckCircle className="mt-0.5 text-red-500" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <img
        loading="lazy"
        className="rounded-2xl border shadow-sm"
        alt="AI Receptionist"
        src="https://images.unsplash.com/photo-1525182008055-f88b95ff7980?q=80&w=1400&auto=format&fit=crop"
      />
    </section>
  );
}
