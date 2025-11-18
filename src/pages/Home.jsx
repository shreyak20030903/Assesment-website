// src/pages/Home.jsx
import React from "react";
import Hero from "../components/Hero";
import AboutRealtor from "../components/AboutRealtor";
import WhyChooseUs from "../components/WhyChooseUs";
import ImageCollage from "../components/ImageCollage";
import ProjectsSection from "../components/ProjectsSection";
import ClientLogos from "../components/ClientLogos";
import Testimonials from "../components/Testimonials";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

export default function Home(){
  return (
    <main>
      <Hero />
      <AboutRealtor/>
      <WhyChooseUs />
      <ImageCollage />
      <section className="py-8 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-indigo-600">About Us</h2>
          <p className="mt-3 text-gray-600 max-w-3xl mx-auto">Fifteen years of experience in real estate, excellent customer service and a
          commitment to work hard, listen and follow through. We provide quality services
          to build relationships with clients and, more importantly, maintain those relationships
          by communicating effectively.</p>
          <button className="mt-6 border px-4 py-2 rounded text-indigo-600">Learn More</button>
        </div>
      </section>
      <ProjectsSection />
      <ClientLogos />
      <Testimonials />
      <CTASection />
      <Footer />
    </main>
  );
}
