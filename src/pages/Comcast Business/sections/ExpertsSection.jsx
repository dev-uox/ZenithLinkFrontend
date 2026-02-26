import React from "react";

export default function ExpertsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-gray-900">
          Our team of experts is ready to help
        </h2>
        <p className="mt-3 text-center text-gray-600">
          Whether you have questions or need on-site support, we’ve got you
          covered.
        </p>

        <div className="mt-10 grid md:grid-cols-2 gap-8">
          {/* CARD 1 */}
          <article className="rounded-xl overflow-hidden border border-gray-200 bg-white">
            <img
              src="https://images.unsplash.com/photo-1682345262055-8f95f3c513ea?q=80&w=1170&auto=format&fit=crop"
              alt="Professional installation"
              className="w-full h-64 sm:h-72 object-cover"
              loading="lazy"
            />
            <div className="p-8 text-center">
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                Fast, convenient installation
              </h3>
              <p className="mt-2 text-gray-600">
                Get timely professional installation windows — even when you
                order online.
              </p>
            </div>
          </article>

          {/* CARD 2 */}
          <article className="rounded-xl overflow-hidden border border-gray-200 bg-white">
            <img
              src="https://images.unsplash.com/photo-1525182008055-f88b95ff7980?q=80&w=1600&auto=format&fit=crop"
              alt="Customer support team"
              className="w-full h-64 sm:h-72 object-cover"
              loading="lazy"
            />
            <div className="p-8 text-center">
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                Support when you need it
              </h3>
              <p className="mt-2 text-gray-600">
                Get help from local experts plus 24/7 phone and chat support.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
