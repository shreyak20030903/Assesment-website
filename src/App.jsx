// src/App.jsx
import React, { Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProjectsPage from "./pages/Projects";
import Clients from "./pages/Clients";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import AddProject from "./pages/AddProject";
import AddClient from "./pages/AddClient";

function NotFound(){ return <div className="min-h-[60vh] flex items-center justify-center"><h2 className="text-xl">404 — Page not found</h2></div>; }

export default function App(){
  return (
    <Router>
      <Navbar />
      <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/add-project" element={<AddProject />} />
          <Route path="/admin/add-client" element={<AddClient />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Router>
  );
}
