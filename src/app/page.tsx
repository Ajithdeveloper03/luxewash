"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import IndustrialHeroBanner from "@/components/IndustrialHeroBanner";
import RibbonBanner from "@/components/RibbonBanner";
import HeroSection from "@/components/HeroSection";
import IndustriesSection from "@/components/IndustriesSection";
import ApproachSection from "@/components/ApproachSection";
import CommercialServicesSection from "@/components/CommercialServicesSection";
import ClientTestimonials from "@/components/ClientTestimonials";
import FAQSection from "@/components/FAQSection";
import PlanCareCTA from "@/components/PlanCareCTA";
import SiteFooter from "@/components/SiteFooter";
import ScrollReveal from "@/components/ScrollReveal";
import CursorFoam from "@/components/CursorFoam";

export default function Home() {
  const [selectedIndustry, setSelectedIndustry] = useState("Other Business");

  const openPlanCare = (industry?: string) => {
    if (industry) setSelectedIndustry(industry);
    document.getElementById("partner-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#faf8f5] text-[#191024]">
      <CursorFoam />
      <Navbar onOpenPlanCare={openPlanCare} />
      <div id="facility">
        <IndustrialHeroBanner onOpenQuote={openPlanCare} />
      </div>
      <ScrollReveal><RibbonBanner /></ScrollReveal>
      <HeroSection onOpenPlanCare={() => openPlanCare("Hotels & Resorts")} />
      <ScrollReveal><IndustriesSection onSelectIndustry={openPlanCare} /></ScrollReveal>
      <ScrollReveal><ApproachSection onOpenPlanCare={() => openPlanCare()} /></ScrollReveal>
      <ScrollReveal><CommercialServicesSection onOpenQuote={openPlanCare} /></ScrollReveal>
      <ScrollReveal><ClientTestimonials /></ScrollReveal>
      <ScrollReveal><FAQSection /></ScrollReveal>
      <ScrollReveal><PlanCareCTA initialIndustry={selectedIndustry} /></ScrollReveal>
      <ScrollReveal><SiteFooter /></ScrollReveal>
    </main>
  );
}
