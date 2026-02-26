import Spectrum from "../../../assets/providerImages/spectrum.png";
import Att from "../../../assets/providerImages/att.png";
import Comcast from "../../../assets/providerImages/comcast.png";
import Home5 from "../../../assets/images/home5.jpeg";
import { FaPhoneAlt } from "react-icons/fa";
const PHONE = "1-855-744-2407";
export default function Explenation() {
  return (
    <section className="py-8 sm:py-12 md:py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div className="order-2 lg:order-1 animate-slideUp">
            <div className="overflow-hidden rounded-lg sm:rounded-xl shadow-lg transition-all duration-500 hover:shadow-xl">
              <img
                src={Home5}
                alt="Check internet providers in your area"
                className="w-full rounded-lg sm:rounded-xl shadow-lg object-cover h-48 sm:h-64 md:h-80 lg:h-96 transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

          <div
            className="order-1 lg:order-2 animate-slideUp"
            style={{ animationDelay: "0.1s" }}
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 transition-colors duration-300">
              Find Internet Providers in Your Area
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <p className="text-gray-700 text-sm sm:text-base md:text-lg transition-colors duration-300">
                We provide reliable internet service from trusted providers —{" "}
                <span className="font-semibold text-gray-900">Spectrum</span>,{" "}
                <span className="font-semibold text-gray-900">AT&T</span>, and{" "}
                <span className="font-semibold text-gray-900">Comcast</span>.
                Coverage varies by location.
              </p>
              <p className="text-gray-700 text-sm sm:text-base md:text-lg transition-colors duration-300">
                Internet speeds depend on your plan, connection type (DSL,
                cable, or fiber), distance to the network, and your Wi-Fi
                router's performance.
              </p>
            </div>

            <div className="mt-6 sm:mt-8">
              <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base transition-colors duration-300">
                Trusted by leading providers:
              </p>
              <div className="flex flex-wrap gap-4 sm:gap-6 items-center">
                <img
                  src={Spectrum}
                  alt="Spectrum"
                  className="h-8 sm:h-10 md:h-12 object-contain transition-all duration-300 hover:scale-110"
                />
                <img
                  src={Att}
                  alt="AT&T"
                  className="h-8 sm:h-10 md:h-12 object-contain transition-all duration-300 hover:scale-110"
                />
                <img
                  src={Comcast}
                  alt="Comcast"
                  className="h-8 sm:h-10 md:h-12 object-contain transition-all duration-300 hover:scale-110"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* CTA Band */}
      <section className="py-6 sm:py-8 bg-red-50">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 md:p-8 text-center shadow-sm transition-all duration-300 hover:shadow-md animate-slideUp">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-3 sm:mb-4 transition-colors duration-300">
              Find the best plan for your business
            </h2>
            <a
              href={`tel:${PHONE.replaceAll?.("-", "")}`}
              className="inline-flex items-center gap-2 sm:gap-3 text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-red-600 hover:text-red-700 transition-all duration-300 group"
            >
              <FaPhoneAlt className="text-sm sm:text-base transition-transform duration-300 group-hover:scale-110" />
              {PHONE}
            </a>
            <p className="text-gray-600 mt-2 sm:mt-3 text-sm sm:text-base transition-colors duration-300">
              Call now for personalized assistance
            </p>
          </div>
        </div>
      </section>
    </section>
  );
}
