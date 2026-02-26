import { FaPhoneAlt, FaHeadset } from "react-icons/fa";



const PHONE = "1-855 744 2407";
const TEL_HREF = `tel:${PHONE}`;    

export default function SpeakWithSpecialist() {
  return (
     <section className="bg-gray-50 py-12" aria-labelledby="specialist-heading">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 id="specialist-heading" className="text-3xl md:text-4xl font-bold">
                Speak with a Specialist
              </h2>
              <p className="mt-2 mb-10 text-lg md:text-xl text-gray-600">
                Contact us to speak with our U.S.-based team of small business specialists.
              </p>
    
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl border shadow-sm text-center flex flex-col h-full py-10">
                  <FaPhoneAlt className="mx-auto text-red-700 text-5xl" aria-hidden />
                  <h3 className="mt-3 font-semibold text-xl">Call to Order Business Service</h3>
                  <p className="text-gray-600 text-md flex-1">Available Monday – Friday, 8am – 5pm ET.</p>
                  <a
                    href={TEL_HREF}
                    className="mt-3 px-4 py-2 border border-red-700 text-red-700 rounded-full hover:bg-red-700 hover:text-white transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                    aria-label={`Call ${PHONE}`}
                  >
                    {PHONE}
                  </a>
                </div>
    
                <div className="bg-white p-6 rounded-xl border shadow-sm text-center flex flex-col h-full py-10">
                  <FaHeadset className="mx-auto text-red-700 text-5xl" aria-hidden />
                  <h3 className="mt-3 font-semibold text-xl">We’ll Call You</h3>
                  <p className="text-gray-600 text-md flex-1">
                    Have one of our specialists contact you during business hours.
                  </p>
                  <button
                    type="button"
                    className="mt-3 px-4 py-2 border border-red-700 text-red-700 rounded-full hover:bg-red-700 hover:text-white transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                    aria-label="Fill out contact form"
                  >
                    Fill out contact form
                  </button>
                </div>
              </div>
            </div>
          </section>
  );
}
