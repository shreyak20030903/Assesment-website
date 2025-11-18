// src/components/Hero.jsx
import React from "react";
// if you use a LeadForm component, keep it; else the card contains simple inputs
import LeadForm from "./LeadForm";

export default function Hero() {
  // If filename has space, use encodeURI; else ensure it's renamed to new-home-1.svg
 //const banner = encodeURI("/assets/projects/new-home.svg");

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/assets/projects/new-home.svg"
          alt="hero"
          className="w-full h-full object-cover object-top" /* object-top to avoid top-cropping */
        />
        <div className="absolute inset-0 bg-black/25" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-8 items-center">
        {/* Left: Big 3-line heading (large) */}
        <div className="text-white z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Consultation,
            <br />
            Design, &amp;
            <br />
            Marketing
          </h1>

          
        </div>

        {/* Right: consultation card styled */}
        <div className="z-10 flex justify-end">
          <div className="bg-[rgba(17,39,78,0.88)] border border-white/20 rounded-xl p-6 shadow-xl w-full max-w-sm">
            <h3 className="text-lg font-semibold text-white">Get a Free Consultation</h3>
            <p className="text-sm text-white/80 mt-1">Fill details and we'll get back in 24 hours.</p>

            {/* Use existing LeadForm if you want validation & submit; else simple fields */}
            <div id="lead" className="mt-4 space-y-3">
              <input placeholder="Full name" className="w-full bg-transparent border border-white/30 rounded px-3 py-2 text-white placeholder-white/70" />
              <input placeholder="Email address" type="email" className="w-full bg-transparent border border-white/30 rounded px-3 py-2 text-white placeholder-white/70" />
              <input placeholder="Mobile (optional)" className="w-full bg-transparent border border-white/30 rounded px-3 py-2 text-white placeholder-white/70" />
              <input placeholder="Area / City" className="w-full bg-transparent border border-white/30 rounded px-3 py-2 text-white placeholder-white/70" />
              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded mt-1">Get Quick Reply</button>
            </div>

            <p className="mt-3 text-xs text-white/70">No spam. We respect your privacy.</p>
          </div>
        </div>

        {/* decorative shapes (already provided) */}
        <img src="/assets/shapes/Ellipse 1.svg" alt="" className="absolute left-8 top-12 w-20 opacity-60 pointer-events-none" />
        <img src="/assets/shapes/Ellipse 7.svg" alt="" className="absolute right-20 top-28 w-28 opacity-60 pointer-events-none" />
        <img src="/assets/shapes/Ellipse 8.svg" alt="" className="absolute -right-24 bottom-10 w-96 opacity-10 pointer-events-none" />
      </div>
    </section>
  );
}
