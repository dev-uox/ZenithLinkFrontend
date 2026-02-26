import React from "react";
import { FaCheck } from "react-icons/fa";

export default function AllInOneSection() {
  return (
    <section className="py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-[1.05fr_1fr] gap-8 items-center">
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight text-gray-900">
              All-in-one solution
              <br className="hidden sm:block" />
              management
            </h2>

            <p className="mt-4 text-[15px] text-gray-700 max-w-xl">
              Manage all aspects of your account—from connection status to
              billing—in one place.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-x-10 gap-y-4 text-[15px]">
              <ul className="space-y-4">
                <li className="flex items-start gap-2">
                  <FaCheck className="mt-1 text-red-700 shrink-0" />
                  <span>Monitor the status of your connection and services</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheck className="mt-1 text-red-700 shrink-0" />
                  <span>
                    Manage settings on your public and private WiFi networks
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheck className="mt-1 text-red-700 shrink-0" />
                  <span>
                    Access and control add-ons like WiFi Pro & SecurityEdge™
                  </span>
                </li>
              </ul>

              <ul className="space-y-4">
                <li className="flex items-start gap-2">
                  <FaCheck className="mt-1 text-red-700 shrink-0" />
                  <span>
                    Compare data usage from the past 7, 30, or 6 months
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheck className="mt-1 text-red-700 shrink-0" />
                  <span>
                    Troubleshoot, restart, and test the speed of your gateway
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheck className="mt-1 text-red-700 shrink-0" />
                  <span>
                    View bills, recommendations, and chat with live support
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div>
            <img
              src="https://cdn.prod.website-files.com/65b7981897ba2e51087129d0/65ce4486cde877e511559ea6_AdobeStock_419881291.webp"
              alt="Manage your business services"
              className="w-full h-[420px] sm:h-[500px] object-cover rounded-xl"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}