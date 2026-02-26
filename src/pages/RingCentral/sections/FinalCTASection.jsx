import { Link } from "react-router-dom";

export default function FinalCTASection() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-16 text-center">
      <div className=" rounded-3xl bg-gradient-to-r from-red-500 to-amber-500 p-10 text-white">
        <h2 className="  text-3xl font-extrabold">
          Switch to a smarter business phone
        </h2>
        <p className="mt-2 opacity-90">
          Start free — no credit card required
        </p>

        <div className="mt-6">
          <Link
            to="/contact-us"
            className="px-8 py-3 border border-white rounded-xl font-semibold hover:bg-white/10"
          >
            Contact Sales
          </Link>
        </div>
      </div>
    </section>
  );
}