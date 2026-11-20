"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import IndustrialHeroBanner from "@/components/IndustrialHeroBanner";
import RibbonBanner from "@/components/RibbonBanner";
import HeroSection from "@/components/HeroSection";
import DeepStainWashSection from "@/components/DeepStainWashSection";
import ApproachSection from "@/components/ApproachSection";
import CommercialServicesSection from "@/components/CommercialServicesSection";
import ClientTestimonials from "@/components/ClientTestimonials";
import FAQSection from "@/components/FAQSection";
import PureLinenTransformationSection from "@/components/PureLinenTransformationSection";
import SiteFooter from "@/components/SiteFooter";
import ScrollReveal from "@/components/ScrollReveal";
import CursorFoam from "@/components/CursorFoam";
import PlanCareModal from "@/components/PlanCareModal";

export default function Home() {
  const [isPlanCareOpen, setIsPlanCareOpen] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState<string | undefined>();

  const openPlanCare = (industry?: string) => {
    const value = industry?.toLowerCase() ?? "";
    const matchedIndustry = /health|medical|hospital/.test(value)
      ? "Healthcare & Institutions"
      : /restaurant|catering/.test(value)
      ? "Restaurants & Catering"
      : /residen|home/.test(value)
      ? "Residences"
      : /hotel|hospitality/.test(value)
      ? "Hotels & Resorts"
      : undefined;

    setSelectedIndustry(matchedIndustry);
    setIsPlanCareOpen(true);
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#f7f3fb] text-[#2b1b38]">
      <CursorFoam />
      <Navbar onOpenPlanCare={openPlanCare} />
      <div id="facility">
        <IndustrialHeroBanner onOpenQuote={openPlanCare} />
      </div>
      <ScrollReveal><RibbonBanner /></ScrollReveal>
      <HeroSection onOpenPlanCare={openPlanCare} />
      <div id="industries"><DeepStainWashSection /></div>
      <ScrollReveal><ApproachSection onOpenPlanCare={openPlanCare} /></ScrollReveal>
      <ScrollReveal><CommercialServicesSection onOpenQuote={openPlanCare} /></ScrollReveal>
      <ScrollReveal><ClientTestimonials /></ScrollReveal>
      <ScrollReveal><FAQSection /></ScrollReveal>
      <div id="partner-form"><PureLinenTransformationSection onOpenEnquiry={() => openPlanCare("Residences")} /></div>
      <ScrollReveal><SiteFooter /></ScrollReveal>
      {isPlanCareOpen && (
        <PlanCareModal
          key={selectedIndustry ?? "general"}
          isOpen={isPlanCareOpen}
          onClose={() => setIsPlanCareOpen(false)}
          preSelectedIndustry={selectedIndustry}
        />
      )}
    </main>
  );
}
