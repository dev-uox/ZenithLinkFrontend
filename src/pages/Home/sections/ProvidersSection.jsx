import Spectrum from "../../../assets/providerImages/spectrum.png";
import Att from "../../../assets/providerImages/att.png";
import Comcast from "../../../assets/providerImages/comcast.png";
import Acc from "../../../assets/providerImages/Acc.png";
import { Link } from "react-router-dom";

export default function ProvidersSection() {
  const providers = [
    {
      name: "Spectrum Business",
      img: Spectrum,
      desc: "Fast fiber-powered internet with unlimited data.",
      link: "/internet/SpectrumBusiness",
    },
    {
      name: "AT&T Business",
      img: Att,
      desc: "Reliable nationwide fiber & DSL coverage.",
      link: "/internet/AttBusiness",
    },
    {
      name: "Comcast Business",
      img: Comcast,
      desc: "Cable & fiber plans with high uptime.",
      link: "/internet/ComcastBusiness",
    },
    {
      name: "ACC Business",
      img: Acc,
      desc: "Affordable VoIP & business solutions.",
      link: "/internet/AccBusiness",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">
          Our Internet Providers
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {providers.map((p) => (
            <div
              key={p.name}
              className="border rounded-xl p-6 text-center hover:shadow-lg transition"
            >
              <img src={p.img} className="h-20 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">{p.name}</h3>
              <p className="text-gray-600 mb-4">{p.desc}</p>
              <Link
                to={p.link}
                className="block border border-red-600 text-red-600 py-2 rounded-lg hover:bg-red-600 hover:text-white transition"
              >
                Explore
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
