// src/pages/Contact.jsx
import React from "react";
import LeadForm from "../components/LeadForm";

export default function Contact(){
  return (
    <div className="min-h-screen py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-indigo-600">Contact Us</h2>
        <p className="text-gray-600 mt-2">Reach out for a free consultation.</p>
        <div className="mt-6 bg-white p-6 rounded shadow">
          <LeadForm />
        </div>
      </div>
    </div>
  );
}
