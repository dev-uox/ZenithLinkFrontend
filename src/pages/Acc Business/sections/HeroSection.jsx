import { FaPhoneAlt } from "react-icons/fa";

const PHONE = "855.325.6063";

export default function HeroSection() {
  return (
      <section className="relative isolate min-h-[420px] sm:min-h-[520px] lg:min-h-[560px]">
            <img
              alt="Small business counter"
              className="absolute inset-0 h-full w-full object-cover"
              src="https://www.shutterstock.com/image-photo/business-financing-accounting-banking-concept-600nw-2441922909.jpg"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/30" />
            <div className="relative max-w-7xl mx-auto gap-6 px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
              <div className="w-full md:w-[700px] flex flex-col gap-4">
                <p className="text-xs tracking-widest font-semibold text-gray-600">
                  ACC BUSINESS®
                </p>
                <h1 className="mt-1 text-4xl md:text-5xl font-extrabold leading-tight">
                  Fast, reliable internet built for business
                </h1>
                <p className="mt-3 text-gray-700 max-w-2xl">
                  Check availability by ZIP code and see the best offers for your
                  address. No surprises — just business-grade connectivity.
                </p>
                <div className="mt-4">
                  <a
                    href={`tel:${PHONE.replace(/\D/g, "")}`}
                    className="inline-flex items-center gap-2 rounded-full bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    <FaPhoneAlt /> Call {PHONE}
                  </a>
                </div>
              </div>
            </div>
          </section>
  );
}
