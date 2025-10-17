import React from "react";
import leadImage from "../assets/problem.png"; 

export function ProblemsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        <img
          src={leadImage}
          alt="LeadCRM Illustration"
          className="mx-auto w-full h-auto rounded-2xl"
        />
      </div>
    </section>
  );
}
