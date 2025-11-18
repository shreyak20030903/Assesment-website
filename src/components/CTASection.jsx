// src/components/CTASection.jsx
import React from "react";

export default function CTASection(){
  return (
    <section className="py-16">
      <div className="relative">
        <img src="/assets/projects/Rectangle.svg" alt="cta" className="w-full h-64 object-cover" />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white max-w-3xl px-4">
            <h3 className="text-2xl font-semibold">Learn more about our listing process</h3>
            <p className="mt-3">Staging, design and marketing to get top dollar.</p>
            <button className="mt-4 bg-white text-indigo-700 px-4 py-2 rounded">Learn More</button>
          </div>
        </div>
      </div>
    </section>
  );
}
