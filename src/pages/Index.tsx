import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import CurrencyShowcase from "@/components/CurrencyShowcase";

const Index = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <HowItWorks/>
      <CurrencyShowcase/>
    </div>
  );
};

export default Index;
