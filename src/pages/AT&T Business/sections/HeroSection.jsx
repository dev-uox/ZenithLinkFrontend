import { FaChevronRight } from "react-icons/fa";
const PHONE = "1-855-744-2407";
const telHref = `tel:${PHONE.replace(/\D/g, "")}`;

export default function HeroSection() {
  return (
    
          <section className="bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-[2fr_1fr] gap-6">
              {/* LEFT CARD */}
              <article className="relative rounded-3xl overflow-hidden shadow-sm bg-white min-h-[460px] md:min-h-[550px]">
                <img
                  src="https://images.unsplash.com/photo-1544006659-f0b21884ce1d?q=80&w=2000&auto=format&fit=crop"
                  alt="Team collaborating"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                {/* overlay (fixed typo: via-*) */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/80 to-transparent" />
                <div className="relative z-10 h-full p-6 md:p-10 flex">
                  <div className="max-w-2xl text-gray-900 flex flex-col justify-between">
                    <div>
                      <p className="text-lg md:text-xl opacity-90">
                        Fast. Reliable. Secure.
                      </p>
                      <h2 className="mt-2 text-3xl md:text-5xl font-extrabold leading-tight">
                        Get AT&amp;T Business Fiber
                        <br />
                        starting at $40/mo.
                      </h2>
                      <p className="mt-3 text-gray-900 text-base md:text-2xl">
                        When you bundle with a business wireless plan.
                      </p>
    
                      <p className="mt-4 text-[16px] leading-5 text-gray-700">
                        Price plus taxes and fees for AT&amp;T Business Fiber 300
                        after $30/mo. discount with eligible wireless svc (min
                        $70/mo). Ltd availability/areas.
                        
                      </p>
    
                      <a
                        href={telHref}
                        className="mt-4 inline-flex items-center gap-2 text-red-700 font-semibold"
                      >
                        Call {PHONE} <FaChevronRight className="opacity-90" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
    
              {/* RIGHT CARD */}
              <article className="relative rounded-3xl overflow-hidden shadow-sm bg-white p-6 md:p-8 min-h-[460px] md:min-h-[550px]">
                <div
                  className="absolute inset-0"
                  aria-hidden
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.92), rgba(245,248,252,0.92)), repeating-linear-gradient(135deg, rgba(0,0,0,0.04) 0 16px, transparent 16px 32px)",
                  }}
                />
                <div className="relative z-10">
                  <p className="text-lg md:text-xl text-gray-700">
                    AT&amp;T Business Fiber®
                  </p>
                  <h2 className="mt-1 text-2xl md:text-5xl font-extrabold text-gray-900">
                    Get up to two months free*
                  </h2>
                  <p className="mt-3 text-gray-700 md:text-xl">
                    Plus, we’ll cover your early termination fee up to $750 when
                    switching from another provider.
                  </p>
                  <p className="mt-4 text-[16px] leading-5 text-gray-600">
                    *1 month with 500M; 2 months with 1 GIG+. Fees extra. Up to $750
                    via reward card. Redemption &amp; proof of eligibility required.
                    Ltd availability/areas.
                   
                  </p>
                </div>
    
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop"
                  alt="Customer on tablet"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white to-white/55" />
              </article>
            </div>
          </section>
  );
}
