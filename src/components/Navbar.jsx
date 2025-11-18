// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <img src="/assets/projects/logo.svg" alt="logo" className="h-8 w-auto" />
          </Link>

          <nav className="hidden md:flex gap-6 items-center text-sm">
            <Link to="/" className="text-gray-700 hover:text-indigo-600">Home</Link>
            {/* <Link to="/projects" className="text-gray-700 hover:text-indigo-600">Projects</Link> */}
            <Link to="/admin" className="text-gray-700 hover:text-indigo-600">Admin</Link>
            <Link to="/clients" className="text-gray-700 hover:text-indigo-600">Clients</Link>
            <Link to="/testimonials" className="text-gray-700 hover:text-indigo-600">Testimonials</Link>
            <Link to="/contact" className="px-3 py-2 bg-orange-500 text-white rounded hover:bg-orange-600">Contact</Link>
          </nav>

          <div className="md:hidden">
            {/* Mobile simple nav: you can replace with a drawer/library */}
            <details>
              <summary className="cursor-pointer p-2 rounded hover:bg-gray-100">Menu</summary>
              <div className="bg-white shadow-md p-4 rounded mt-2">
                <Link to="/" className="block py-1">Home</Link>
                <Link to="/projects" className="block py-1">Projects</Link>
                <Link to="/clients" className="block py-1">Clients</Link>
                <Link to="/contact" className="block py-1">Contact</Link>
              </div>
            </details>
          </div>
        </div>
      </div>
    </header>
  );
}
