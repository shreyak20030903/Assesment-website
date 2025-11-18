// src/components/ClientLogos.jsx
import React from "react";

export default function ClientLogos(){
  const logos = [1,2,3,4,5].map(i=>`/assets/logos/client-${i}.png`);
  return (
    <div className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex gap-6 items-center justify-center overflow-x-auto no-scrollbar">
          {logos.map((l,idx)=>(
            <div key={idx} className="p-2">
              <img src={l} alt={`logo-${idx}`} className="h-10 object-contain" onError={(e)=>e.target.src="/assets/logos/client-1.png"} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
