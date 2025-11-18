// src/pages/Admin.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Admin(){
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-indigo-600">Admin Dashboard</h2>
        <div className="mt-6 flex gap-4">
          <Link to="/admin/add-project" className="px-4 py-2 bg-indigo-600 text-white rounded">Add Project</Link>
          <Link to="/admin/add-client" className="px-4 py-2 bg-indigo-600 text-white rounded">Add Client</Link>
        </div>
        <p className="mt-4 text-gray-600">Use the forms to upload images and data — they will be saved to the backend and show on UI.</p>
      </div>
    </div>
  );
}
