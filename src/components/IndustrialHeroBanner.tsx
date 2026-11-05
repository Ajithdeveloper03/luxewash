"use client";

import { assetPath } from "@/lib/site";
import { ArrowUpRight, ShieldCheck, Clock, Building2 } from "lucide-react";

interface IndustrialHeroBannerProps {
  onOpenQuote: (industry?: string) => void;
}

export default function IndustrialHeroBanner({ onOpenQuote }: IndustrialHeroBannerProps) {
  const specs = [
    { label: "Daily Throughput", value: "35,000 lbs" },
    { label: "Thermal Sanitization", value: "165°F / 74°C" },
    { label: "On-Time Dispatch", value: "99.85%" },
    { label: "Fleet Coverage", value: "Metropolitan Area" },
  ];

  return (
    <section className="relative w-full min-h-[560px] lg:min-h-[620px] flex flex-col justify-between text-white overflow-hidden border-b border-[#102f3a]">
      
      {/* 1. FULL BACKGROUND VIDEO with a still image fallback */}
      <div className="absolute inset-0 z-0">
        <video
          className="absolute inset-0 h-full w-full object-cover object-[58%_center] saturate-[0.9]"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={assetPath("/images/industrial-facility.jpg")}
          aria-hidden="true"
        >
          <source
            src={assetPath("/images/back%20ground%20video.mp4")}
            type="video/mp4"
          />
        </video>

        {/* Light overlays retain text contrast while letting the video show through. */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#102f3a]/35 via-[#102f3a]/15 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102f3a]/25 via-transparent to-[#102f3a]/5" />
        <div className="absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-[#285c65]/5 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#102f3a]/40 to-transparent" />
      </div>

      {/* 2. MAIN HERO CONTENT OVERLAY - Compact Spacing */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center px-5 pb-8 pt-24 sm:px-8 sm:pt-28">
        <div className="max-w-2xl xl:max-w-3xl">
          {/* Small Top Badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#b49a68]/50 bg-[#102f3a]/70 px-3 py-1 text-[10.5px] font-sans font-semibold uppercase tracking-[0.2em] text-[#ddd0b0] shadow-sm backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#c6b384] animate-pulse" />
            <span>Commercial Laundry Excellence</span>
          </div>

          {/* Headline - High contrast with drop shadow */}
          <h1 className="font-serif text-[38px] sm:text-[50px] xl:text-[60px] leading-[1.08] text-white font-medium tracking-[-0.02em] mb-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
            Commercial Laundry <br />
            Excellence for <br />
            <span className="not-italic font-normal text-white">
              Healthcare &amp; Hospitality
            </span>
          </h1>

          {/* Short, Concise Description */}
          <p className="mb-6 max-w-[560px] text-[14.5px] font-normal leading-[1.7] text-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] sm:text-[16px]">
            Premium laundry solutions built for businesses that demand reliability, compliance, and pristine results. Medical-grade sanitization with industry-leading turnaround times.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 mb-7">
            <button
              onClick={() => onOpenQuote("Commercial Enterprise")}
              className="brand-button group inline-flex items-center justify-center gap-2 rounded border px-6 py-3 text-[13px] font-semibold tracking-wide transition-all duration-200 hover:scale-102"
            >
              <span>Request Quote</span>
              <ArrowUpRight className="w-4 h-4 text-[#ddd0b0] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            <a
              href="#industries"
              className="brand-button-gold inline-flex items-center gap-2 rounded border px-5 py-3 text-[13px] font-semibold backdrop-blur-md"
            >
              <span>View Services</span>
            </a>
          </div>

          {/* Trust Indicators Row */}
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-white/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] sm:gap-7 sm:text-[12.5px]">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#c6b384]" />
              <span>Serving 500+ Businesses</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#c6b384]" />
              <span>24/7 Operations</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#c6b384]" />
              <span>OSHA Compliant</span>
            </div>
          </div>

        </div>
      </div>

      {/* 3. BOTTOM PLANT METRICS STRIP - Clean & Sleek */}
      <div className="relative z-10 w-full border-t border-[#b49a68]/35 bg-[#102f3a]/70 px-5 py-3.5 backdrop-blur-sm sm:px-8">
        <div className="max-w-[1360px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-[#123743]/50">
            {specs.map((item, i) => (
              <div key={item.label} className={i !== 0 ? "pt-2 md:pt-0" : ""}>
                <div className="font-serif text-lg sm:text-2xl font-semibold text-white">
                  {item.value}
                </div>
                <div className="text-[10px] sm:text-[10.5px] font-sans uppercase tracking-[0.16em] text-[#c6b384] font-medium">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
