import Home2 from "../../../assets/images/home2.jpeg";
import Home3 from "../../../assets/images/home3.jpeg";
import Home4 from "../../../assets/images/home4.jpeg";
import { TiTick } from "react-icons/ti";
import { FaRegUserCircle, FaPhoneAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const PHONE = "1-855-744-2407";

const blocks = [
  {
    img: Home2,
    title: "Superior Experience",
    points: [
      "Fast, reliable business Internet",
      "Flexible plans and pricing",
      "Multi-year price guarantees available",
    ],
  },
  {
    img: Home3,
    title: "Exceptional Service",
    points: [
      "24/7 customer support",
      "Local technicians with same-day availability",
      "30-day money-back guarantee",
    ],
  },
  {
    img: Home4,
    title: "Leading Technology",
    points: [
      "Fast, secure network",
      "Advanced Wi-Fi for speed and security",
      "Nationwide 5G with business mobile plans",
    ],
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white">
      {/* WHY CHOOSE US */}
      <div className="py-8 sm:py-12 md:py-16 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-slideUp">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Our Services?
          </h2>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg">
            We are committed to keeping you connected 100% of the time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {blocks.map((block, index) => (
            <div
              key={block.title}
              className="bg-white "
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-6 overflow-hidden ">
                <img
                  src={block.img}
                  alt={block.title}
                  className="w-full h-40 sm:h-48 object-cover  transition-transform duration-700 hover:scale-105"
                />
              </div>

              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">
                {block.title}
              </h3>

              <ul className="space-y-3">
                {block.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                  
                    <span className="text-gray-700 text-sm sm:text-base">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* CONTACT OPTIONS */}
      <section className="py-8 sm:py-12 md:py-16 bg-red-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-slideUp">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Speak with a Specialist
            </h2>
            <p className="text-gray-600 text-sm sm:text-base md:text-lg">
              Our small business specialists are ready to help you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {/* CALL */}
            <div className="bg-white  p-6 md:p-8 shadow-sm hover:shadow-lg transition-all animate-slideUp">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 border border-red-300 rounded-full flex items-center justify-center mb-6">
                  <FaPhoneAlt className="text-4xl text-red-600" />
                </div>

                <h3 className="text-lg md:text-xl font-bold mb-3">
                  Call to Order Business Service
                </h3>

                <p className="text-gray-600 mb-6 text-sm sm:text-base">
                  Monday – Friday, 8am – 5pm ET.
                </p>

                <a href={`tel:${PHONE.replace(/-/g, "")}`} className="w-full">
                  <button className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition">
                    {PHONE}
                  </button>
                </a>
              </div>
            </div>

            {/* FORM */}
            <div
              className="bg-white  p-6 md:p-8 shadow-sm hover:shadow-lg transition-all animate-slideUp"
              style={{ animationDelay: "0.1s" }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 border border-red-300 rounded-full flex items-center justify-center mb-6">
                  <FaRegUserCircle className="text-6xl text-red-600" />
                </div>

                <h3 className="text-lg md:text-xl font-bold mb-3">
                  We'll Call You
                </h3>

                <p className="text-gray-600 mb-6 text-sm sm:text-base">
                  Request a call during business hours.
                </p>

                <Link to="/contact-us" className="w-full">
                  <button className="w-full py-3 border border-red-600 text-red-600 hover:bg-red-600 hover:text-white font-semibold rounded-lg transition">
                    Fill Out Contact Form
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
