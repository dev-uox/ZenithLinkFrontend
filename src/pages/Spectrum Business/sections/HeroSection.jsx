import { FaPhoneAlt } from "react-icons/fa";

const PHONE = "1-855 744 2407";
const TEL_HREF = `tel:${PHONE.replace(/\D/g, "")}`;

export default function HeroSection() {
  return (
    <>
      <section
        className="relative bg-white bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop')",
        }}
        aria-label="Spectrum Business promotion"
      >
        <div
          className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl grid lg:grid-cols-12 gap-6 items-center px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <p className="text-sm md:text-base tracking-[0.2em] font-semibold text-gray-600">
              SPECTRUM BUSINESS®
            </p>

            <h1 className="mt-2 text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] text-gray-900">
              Get <span className="text-red-700">4 Months FREE</span>
              <br className="hidden md:block" /> on Internet, Phone,
              <br className="hidden md:block" /> Mobile and TV
            </h1>

            <p className="mt-4 text-gray-600 max-w-xl text-lg md:text-2xl">
              Bundle award-winning Internet with core business services for
              incredible savings. The more services you add, the more is free!
            </p>

            <p className="mt-4 text-xs text-gray-500">
              To receive full discount, customer must maintain qualifying
              services for 25 months.
            </p>

            <div className="mt-6 space-y-5">
              <div className="flex items-start">
                <span
                  className="hidden sm:block h-12 w-[4px] rounded bg-gradient-to-b from-red-600 via-red-500 to-green-500 mr-3"
                  aria-hidden
                />
                <div>
                  <p className="text-base font-semibold text-gray-800">
                    Internet starting at
                  </p>
                  <div className="flex items-end gap-2">
                    <span className="text-5xl md:text-6xl font-bold text-gray-900">
                      $39.99
                    </span>
                    <span className="text-gray-700 text-lg md:text-xl">
                      /mo when bundled
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={TEL_HREF}
                className="inline-flex items-center gap-2 text-gray-800 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-800"
                aria-label={`Call ${PHONE}`}
              >
                <FaPhoneAlt className="text-gray-700" />
                {PHONE}
              </a>
            </div>
          </div>
        </div>
        {/* Trust band */}
      </section>
      <section
        className="bg-red-50 py-6 hidden md:block"
        aria-label="Customer satisfaction"
      >
        <div className="max-w-5xl mx-auto flex items-center justify-center gap-6 px-4 py-4 flex-wrap">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 leading-snug text-center">
            #1 in Customer Satisfaction for Internet Service
          </h2>
        </div>
      </section>
    </>
  );
}
