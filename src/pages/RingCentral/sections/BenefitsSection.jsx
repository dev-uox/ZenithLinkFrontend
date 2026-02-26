import { HiCheck } from "react-icons/hi";

import { Link } from "react-router-dom";


export default function BenefitsSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid md:grid-cols-2 gap-10 items-start">
        {/* Left: Collage */}
        <div className="grid grid-cols-2 gap-6 auto-rows-[160px] sm:auto-rows-[200px] md:auto-rows-[220px]">
          <div className="relative col-span-1 row-span-1 overflow-hidden rounded-2xl bg-gray-100">
            <img
              loading="lazy"
              className="h-full w-full object-cover"
              src="https://t4.ftcdn.net/jpg/02/71/07/79/360_F_271077976_5CONfK9pIQWVVdzJ0DQ307r949UNpdnl.jpg"
              alt="Curbside pickup"
            />
            <div className="absolute left-3 right-3 bottom-3 rounded-xl bg-white/95 shadow-lg border border-gray-200 p-3">
              <div className="text-[10px] text-gray-500 leading-tight">
                MESSAGES
              </div>
              <div className="mt-1 font-semibold text-gray-900 text-sm">
                Order #341
              </div>
              <div className="text-xs text-gray-600">
                Your order is ready for pickup!
              </div>
            </div>
          </div>

          <div className="relative col-span-1 row-span-2 overflow-hidden rounded-2xl bg-gray-100">
            <img
              loading="lazy"
              className="h-full w-full object-cover"
              src="https://img.freepik.com/premium-photo/business-man-making-phone-call-with-smartphone-outdoors-city-street-walking-talking_665053-130.jpg"
              alt="Business owner calling on mobile"
            />
            <div className="absolute top-4 left-4 rounded-2xl bg-white/95 shadow-md border border-gray-200 px-3 py-2 flex items-center gap-2">
              <div className="h-6 w-6 rounded-full bg-amber-100 grid place-items-center text-amber-700 text-xs font-bold">
                •
              </div>
              <div className="text-[11px] text-gray-700">
                To check your account balance press…
              </div>
              <div className="ml-1 h-2 w-2 rounded-full bg-amber-400" />
            </div>
          </div>

          <div className="relative col-span-1 row-span-1 overflow-hidden rounded-2xl bg-gray-100">
            <img
              loading="lazy"
              className="h-full w-full object-cover"
              src="https://images.theconversation.com/files/603049/original/file-20240626-23-fcz5tl.jpg?ixlib=rb-4.1.0&rect=0%2C10%2C6720%2C4456&q=20&auto=format&w=640&fit=clip&dpr=2&usm=12&cs=strip"
              alt="Owner on video call"
            />
          </div>
        </div>

        {/* Right: Copy / bullets */}
        <div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
            The small business phone
            <br /> system with big benefits
          </h2>

          <ul className="mt-6 space-y-6">
            {[
              {
                title: "Get a second phone line in minutes",
                desc: "Setup is easy — port over your existing business phone numbers, or pick new ones.",
              },
              {
                title: "Stay connected in one reliable app",
                desc: "Talk, message, meet, and support customers — from anywhere, on any device.",
              },
              {
                title: "Create a polished brand",
                desc: "Build custom greetings, set up dynamic call routing, and easily triage customer calls.",
              },
              {
                title: "Never miss a customer interaction",
                desc: "Meet your customers where they are, across voice calls and 20+ digital channels.",
              },
            ].map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <span className="mt-[3px] h-5 w-5 rounded-full bg-amber-500/15 text-amber-600 grid place-items-center ring-1 ring-amber-200">
                  <HiCheck className="h-3.5 w-3.5" />
                </span>
                <div>
                  <div className="font-semibold text-gray-900">
                    {item.title}
                  </div>
                  <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>

          <Link
            to="/contact-us"
            className="mt-8 inline-flex items-center rounded-full border border-gray-300 px-5 py-2.5 text-sm font-semibold hover:bg-gray-50 transition"
          >
            Contact sales
          </Link>
        </div>
      </div>
    </section>
  );
}
