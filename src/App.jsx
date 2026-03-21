import React from "react";
import Navbar from "@/layout/Navbar";
import HeroSection from "@/sections/Hero";
import About  from "@/sections/About";
import Education from "@/sections/Education";
import Projects from "@/sections/Projects";
import Contact from "@/sections/Contact";


export default function App() {
  return (
    <div className="min-h-screen bg-background font-inter">
      <Navbar />
      <HeroSection />
      <About />
      <Education />
      <Projects />
      <Contact />
    </div>
  );
}