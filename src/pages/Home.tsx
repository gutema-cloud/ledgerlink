import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 text-gray-900 px-4">
      <div className="max-w-3xl text-center">

        {/* TAGLINE */}
        <h2 className="text-lg md:text-xl text-blue-700 mb-4 font-medium">
          Accounting Expertise — When You Need It.
        </h2>

        {/* MAIN DESCRIPTION (no bold, clean, simple) */}
        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-10 font-normal">
          LedgerLink connects businesses with senior accountants and CPAs who
          provide accurate financials, strategic insight, and dependable support.
        </p>

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-4">
          <Link
            to="/business"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg text-lg font-medium shadow hover:bg-blue-700 transition"
          >
            I’m a Business Owner
          </Link>

          <Link
            to="/accountant"
            className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg text-lg font-medium hover:bg-blue-50 transition"
          >
            I’m an Accountant / Bookkeeper
          </Link>
        </div>

      </div>
    </div>
  );
}
