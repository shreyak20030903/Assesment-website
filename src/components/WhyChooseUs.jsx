// src/components/WhyChooseUs.jsx
import React from "react";

const items = [
  { icon: "/assets/icons/home.svg", title: "Potential ROI", desc: "Optimize pricing and staging to increase seller value." },
  { icon: "/assets/icons/paintbrush-2.svg", title: "Design", desc: "Professional design services to showcase listings." },
  { icon: "/assets/icons/circle-dollar-sign.svg", title: "Marketing", desc: "Targeted marketing to reach qualified buyers quickly." },
];

export default function WhyChooseUs(){
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold text-indigo-600">Why Choose Us?</h2>
        <p className="mt-3 text-gray-500 max-w-2xl mx-auto">We combine design, marketing and sales strategy to deliver results.</p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((it,idx)=>(
            <div key={idx} className="p-6 rounded-lg border hover:shadow-lg transition">
              <div className="w-12 h-12 mx-auto flex items-center justify-center bg-indigo-50 rounded-full">
                <img src={it.icon} alt={it.title} className="w-6 h-6" />
              </div>
              <h3 className="mt-4 font-semibold text-indigo-600">{it.title}</h3>
              <p className="mt-2 text-gray-600 text-sm">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
