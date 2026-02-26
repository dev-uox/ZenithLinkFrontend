import Home1 from "../../../assets/images/home1.jpg";
import { FaPhoneAlt } from "react-icons/fa";

const PHONE = "1-855-744-2407";

export default function HeroSection() {
  return (
    <section className="relative">
      <div className="relative">
        <img
          src={Home1}
          alt="Business internet solutions"
          className="object-cover h-[260px] sm:h-[660px] w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/100  z-10"></div>
        <div className="absolute inset-0 z-20 px-4 sm:px-10 lg:px-20 flex flex-col justify-center items-start">
          <h2 className="font-semibold text-gray-850">ZENITHLINK®</h2>
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold text-gray-900 leading-tight max-w-2xl">
            Free forever. <br />
            Fiber-Powered <br />
            Internet.
          </h1>
          <p className="text-gray-850 text-lg sm:text-xl mt-4 max-w-xl">
            With Spectrum Business, you can get 100 Mbps Fiber-Powered Business
            Internet Advantage free forever when you add four Business Mobile
            lines.
          </p>
          <ul className="list-disc list-inside text-gray-700 mt-4 space-y-2 text-lg">
            <li>Get Advanced WiFi for greater speed and security</li>
          </ul>
          <p className="text-xs pt-5">
            Spectrum Business Internet is powered by fiber and delivered to the
            premises via HFC.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <a href={`tel:${PHONE.replaceAll("-", "")}`}>
              <button className="bg-gray-600 hover:bg-gray-700 px-6 py-2 sm:px-4 sm:py-2 rounded-full shadow-lg text-white font-semibold flex items-center transition">
                <FaPhoneAlt className="mr-3" />
                <span className="text-lg">{PHONE}</span>
              </button>
            </a>
          </div>
        </div>
      </div>
      {/* Trust Banner */}
      <section className="bg-gray-50 py-6 md:py-8 animate-slideUp">
        <div className="container mx-auto px-4">
          <div className="bg-red-50 border-l-4 border-red-600 p-4 sm:p-6 rounded-r-lg transition-all duration-300 hover:shadow-md">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 text-center transition-colors duration-300">
              #1 in Customer Satisfaction for Internet Service
            </h2>
          </div>
        </div>
      </section>
    </section>
  );
}
