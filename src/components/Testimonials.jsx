// src/components/Testimonials.jsx
import React from "react";

const data = [
  { avatar:"/assets/testimonials/avatar-1.jpg", name:"Rowan Smith", role:"Client", text:"Great service and results." },
  { avatar:"/assets/testimonials/avatar-2.jpg", name:"Shipra Kapde", role:"Seller", text:"Professional and fast." },
  { avatar:"/assets/testimonials/avatar-3.jpg", name:"John Lepore", role:"Buyer", text:"Recommended!" },
  { avatar:"/assets/testimonials/avatar-4.jpg", name:"Murry Freeman", role:"Agent", text:"Excellent collaboration." },
  { avatar:"/assets/testimonials/avatar-5.jpg", name:"Lucy", role:"Seller", text:"Amazing design work." },
];

export default function Testimonials(){
  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold text-indigo-600">Happy Clients</h2>
        <div className="mt-8 grid gap-6 grid-cols-1 md:grid-cols-3 lg:grid-cols-5">
          {data.map((t,i)=>(
            <div key={i} className="bg-white rounded-xl p-6 shadow">
              <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full mx-auto" />
              <h4 className="mt-3 font-semibold">{t.name}</h4>
              <p className="text-sm text-gray-500">{t.role}</p>
              <p className="mt-3 text-gray-600 text-sm">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
