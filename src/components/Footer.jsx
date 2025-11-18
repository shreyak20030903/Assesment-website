// src/components/Footer.jsx
import React from "react";

export default function Footer(){
  return (
    <footer className="mt-12">
      <div className="bg-indigo-600 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <img src="/assets/projects/logo.svg" alt="logo" className="h-8" />
  
          </div>

          <div className="flex items-center gap-4">
            <input placeholder="Enter email address" className="px-3 py-2 rounded text-slate-800" />
            <button className="bg-orange-500 px-4 py-2 rounded">Subscribe</button>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 text-white py-4">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-sm">
          <div>© {new Date().getFullYear()} Real Trust. All rights reserved.</div>
          <div className="flex items-center gap-3">
            <img src="/assets/icons/Linkedin.svg" alt="li" className="h-4" />
            {/* add other social icons similarly */}
          </div>
        </div>
      </div>
    </footer>
  );
}
