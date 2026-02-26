import { FaPhoneAlt } from "react-icons/fa";
import Telephone from "../../../assets/Telephone.png";

export default function HeroSection() {
  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-xs tracking-widest text-slate-600 font-semibold">
            SPECTRUMVOIP
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-bold">
            Take your business phone system to new heights
          </h1>
          <p className="mt-4 text-slate-700 max-w-xl">
            Communicate with distinction — why settle for less?
          </p>

          <a
            href="tel:18557442407"
            className="mt-6 inline-flex items-center gap-2 rounded-full border px-6 py-3 font-semibold hover:bg-slate-50"
          >
            <FaPhoneAlt /> 1-855-744-2407
          </a>
        </div>

        <img
          src={Telephone}
          alt="SpectrumVoIP desk phone"
          className="rounded-2xl border shadow-sm"
        />
      </div>
    </section>
  );
}
