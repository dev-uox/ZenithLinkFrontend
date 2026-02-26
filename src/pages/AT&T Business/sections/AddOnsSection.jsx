export default function AddOnsSection() {
  return (
    <section className="py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center">
          AT&amp;T Business Fiber add-ons
        </h2>

        <div className="mt-10 grid md:grid-cols-2 gap-6">
          {/* Voice */}
          <div className="rounded-2xl border bg-white overflow-hidden shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=1600&auto=format&fit=crop"
              alt="Voice services"
              className="h-56 w-full object-cover"
            />
            <div className="p-6">
              <h3 className="font-extrabold text-lg">Voice</h3>
              <p className="mt-2 text-gray-700 text-sm">
                Business calling solutions with conferencing, mobility and
                reliability.
              </p>
              <ul className="mt-3 space-y-1 text-sm font-semibold text-red-700">
                <li>AT&amp;T Phone for Business</li>
                <li>AT&amp;T Office@Hand</li>
              </ul>
            </div>
          </div>

          {/* Security */}
          <div className="rounded-2xl border bg-white overflow-hidden shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1600&auto=format&fit=crop"
              alt="Cybersecurity"
              className="h-56 w-full object-cover"
            />
            <div className="p-6">
              <h3 className="font-extrabold text-lg">Security</h3>
              <p className="mt-2 text-gray-700 text-sm">
                Protect your business with enterprise-grade cybersecurity
                solutions.
              </p>
              <ul className="mt-3 space-y-1 text-sm font-semibold text-red-700">
                <li>Secure Workforce</li>
                <li>SASE with Cisco Meraki</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
