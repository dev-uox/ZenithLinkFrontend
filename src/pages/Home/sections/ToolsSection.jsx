import { useState } from "react";
import BandWidth from "../../../assets/icons/bandwidth.png";
import SpeedoMeter from "../../../assets/icons/speedometer.png";
import BandwidthModal from "../components/BandwidthModal";
import SpeedTestModal from "../components/SpeedTestModal";

export default function ToolsSection() {
  const [openTool, setOpenTool] = useState(null);

  return (
    <>
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            Smart Internet Tools
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Bandwidth Calculator */}
            <div className="bg-white p-8 rounded-xl text-center border hover:shadow-lg transition">
              <img src={BandWidth} className="mx-auto h-16 mb-4" />
              <h3 className="text-xl font-bold mb-2">
                Bandwidth Calculator
              </h3>
              <p className="text-gray-600 mb-4">
                Calculate the ideal speed for your business.
              </p>
              <button
                onClick={() => setOpenTool("bandwidth")}
                className="bg-gray-800 text-white px-6 py-2 rounded-lg"
              >
                Calculate
              </button>
            </div>

            {/* Speed Test */}
            <div className="bg-white p-8 rounded-xl text-center border hover:shadow-lg transition">
              <img src={SpeedoMeter} className="mx-auto h-16 mb-4" />
              <h3 className="text-xl font-bold mb-2">Speed Test</h3>
              <p className="text-gray-600 mb-4">
                Check your current internet speed instantly.
              </p>
              <button
                onClick={() => setOpenTool("speed")}
                className="bg-gray-800 text-white px-6 py-2 rounded-lg"
              >
                Run Test
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      {openTool === "bandwidth" && (
        <BandwidthModal onClose={() => setOpenTool(null)} />
      )}

      {openTool === "speed" && (
        <SpeedTestModal onClose={() => setOpenTool(null)} />
      )}
    </>
  );
}
