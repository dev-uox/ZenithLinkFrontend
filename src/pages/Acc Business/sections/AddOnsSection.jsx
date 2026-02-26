export default function AddOnsSection() {
  return (
    <section className="py-14">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center">
          Add-ons that grow with you
        </h2>

        <div className="mt-10 grid md:grid-cols-2 gap-6">
          {/* Voice */}
          <div className="rounded-2xl overflow-hidden bg-white border shadow-sm">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIwl6S6V2cZUsmN18mvFctpU-OjdBfBz8miA&s"
              alt="Voice services"
              className="h-56 w-full object-cover"
            />
            <div className="p-6">
              <h3 className="font-bold text-lg">Business Voice</h3>
              <p className="mt-2 text-gray-700 text-sm">
                Auto-attendant, call routing, voicemail-to-email and number
                porting for professional communications.
              </p>
            </div>
          </div>

          {/* Security */}
          <div className="rounded-2xl overflow-hidden bg-white border shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1600"
              alt="Security services"
              className="h-56 w-full object-cover"
            />
            <div className="p-6">
              <h3 className="font-bold text-lg">Network Security</h3>
              <p className="mt-2 text-gray-700 text-sm">
                Gateway-level protection with optional advanced threat
                prevention tools.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
