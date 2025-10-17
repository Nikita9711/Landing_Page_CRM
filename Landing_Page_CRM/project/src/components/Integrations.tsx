import React from "react";
// Import your full integration image
import integrationImage from "../assets/curve.png";

export function Integrations() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
      <div className="max-w-7xl text-center">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-[#090F4E] mb-4">
          Our Supported LeadCRM
        </h2>
        <p className="text-[#4D4D4D] max-w-3xl mx-auto mb-16">
          LeadCRM provides Native Integrations with popular CRM tools to make
          the most out of your LinkedIn prospecting. We don't want you to
          miss any revenue opportunity on the internet!
        </p>

        {/* Full Integration Image */}
        <img
          src={integrationImage}
          alt="LeadCRM Integrations"
          className="mx-auto w-full max-w-6xl object-contain mb-10"
        />

        {/* CTA Button */}
        <button className="bg-[#B3FC6A] text-[#000000] px-8 py-4 font-semibold text-lg rounded-lg hover:bg-lime-400 transition-all">
          Let's Integrate your CRM Now!
        </button>
      </div>
    </div>
  );
}
