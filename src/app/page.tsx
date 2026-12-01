"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import VerticalsSection from "@/components/VerticalsSection";
import ProductsSection from "@/components/ProductsSection";
import EducationSection from "@/components/EducationSection";
import SmartAgSection from "@/components/SmartAgSection";
import WhyAndProcessSection from "@/components/WhyAndProcessSection";
import FranchiseAndCtaSection from "@/components/FranchiseAndCtaSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  const [selectedInterest, setSelectedInterest] = useState<string | undefined>(
    undefined
  );

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar onSelectInterest={setSelectedInterest} />
      <main>
        <Hero />
        <AboutSection />
        <VerticalsSection onSelectInterest={setSelectedInterest} />
        <ProductsSection onRequestProductQuote={setSelectedInterest} />
        <EducationSection onSelectTraining={setSelectedInterest} />
        <SmartAgSection onSelectInterest={setSelectedInterest} />
        <WhyAndProcessSection />
        <FranchiseAndCtaSection onSelectInterest={setSelectedInterest} />
        <ContactSection preselectedInterest={selectedInterest} />
      </main>
      <Footer />
    </div>
  );
}
