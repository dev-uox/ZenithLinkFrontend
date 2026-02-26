import { HiOutlineShieldCheck, HiOutlinePhone } from "react-icons/hi2";


export default function HeroSection() {
  return (
   <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase text-red-600">
                <HiOutlineShieldCheck /> Trusted by small businesses
              </span>
              <h1 className="mt-2 text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
                The small-business phone system, trusted by over{" "}
                <span className="text-red-600">500K businesses</span>
              </h1>
              <p className="mt-4 text-gray-700 max-w-xl">
                Run calls, texts, and video in one reliable app. Stay professional
                anywhere with AI-powered tools and analytics that help you grow.
              </p>
            </div>
  
            {/* Phone card image */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-[420px]">
                <img
                  alt="Dialer app mock"
                  loading="lazy"
                  className="w-full h-auto rounded-3xl ring-1 ring-black/5"
                  src="https://thumbs.dreamstime.com/b/phone-dial-screen-display-keypad-numberst-mobile-vector-stock-204294865.jpg"
                />
                <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl border p-4 shadow-sm">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-red-600">
                      <HiOutlinePhone />
                    </span>
                    <div className="text-sm">
                      <div className="font-semibold">Business number</div>
                      <div className="text-gray-500">1-855 744 2407</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
  
         
        </section>
  );
}
