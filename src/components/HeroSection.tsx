"use client";

import React from "react";
import Image from "next/image";
import { assetPath } from "@/lib/site";
import { ArrowUpRight } from "lucide-react";

interface HeroSectionProps {
  onOpenPlanCare: () => void;
}

export default function HeroSection({ onOpenPlanCare }: HeroSectionProps) {
  return (
    <section id="hospitality" className="relative w-full bg-[#f7f3fb] py-10 sm:py-14 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* LEFT COLUMN: Editorial Typography Matching Reference Image 2 */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center">
            
            {/* Tagline / Category Label */}
            <div className="flex items-center gap-2.5 mb-5 sm:mb-7">
              <span className="w-6 h-[1.5px] bg-[#8c68b2]" />
              <span className="text-[11px] sm:text-[12px] font-sans font-semibold tracking-[0.24em] uppercase text-[#8c68b2]">
                B2B LAUNDRY SERVICES
              </span>
            </div>

            {/* Giant Editorial Serif Headline */}
            <h1 className="font-serif text-[30px] sm:text-[62px] xl:text-[74px] leading-[1.04] text-[#4b2c69] font-medium tracking-[-0.02em] mb-7">
              <span className="whitespace-nowrap">Dependable laundry.</span>
              <br />
              <span className="whitespace-nowrap">Built for business.</span>
              <br />
              <span className="italic font-normal text-[#8c68b2] whitespace-nowrap">
                Residences, too.
              </span>
            </h1>

            {/* Subtitle Paragraph */}
            <p className="text-[15px] sm:text-[17px] leading-[1.65] text-[#665c70] max-w-[480px] mb-9 font-normal">
              Reliable scheduled laundry for hotels, healthcare, restaurants, uniforms, and other businesses. Residential laundry is also available.
            </p>

            {/* CTA Group: Let's talk laundry ↗ & Explore industry solutions ↓ */}
            <div className="flex flex-wrap items-center gap-6 sm:gap-8">
              
              <button
                onClick={onOpenPlanCare}
                className="brand-button group inline-flex items-center justify-center gap-3 border px-7 py-3.5 rounded text-[13.5px] font-medium tracking-wide transition-all duration-200"
              >
                <span>Request a B2B Quote</span>
                <ArrowUpRight className="w-4 h-4 text-[#e8ddf2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <button
                type="button"
                onClick={onOpenPlanCare}
                className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#4b2c69] hover:text-[#8c68b2] transition-colors border-b border-[#4b2c69]/40 hover:border-[#8c68b2] pb-0.5"
              >
                <span>Explore Who We Serve</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#8c68b2]" />
              </button>

            </div>

          </div>

          {/* RIGHT COLUMN: Luxury Bed Visual with LW Art of Care Badge & Caption */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-sm overflow-hidden shadow-[0_20px_50px_rgba(36,10,62,0.12)] border border-[#e4d9ee]">
              
              <Image
                src={assetPath("/images/Modern%20Industrial%20Laundry%20Team.png")}
                alt="Laundry team folding fresh linen in a modern industrial laundry facility"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transform hover:scale-102 transition-transform duration-700 ease-out"
              />

              {/* Top Right Circular Badge Stamp - Reference Image 2: "LW / THE ART OF CARE" */}
              <div className="absolute top-5 right-5 sm:top-7 sm:right-7 z-20 pointer-events-none">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-white/60 bg-white/20 backdrop-blur-[6px] flex flex-col items-center justify-center p-2 text-center shadow-lg">
                  <div className="w-[calc(100%-6px)] h-[calc(100%-6px)] rounded-full border border-white/40 flex flex-col items-center justify-center">
                    <span className="font-serif text-base sm:text-lg font-bold tracking-tight text-white drop-shadow-sm leading-none">
                      LW
                    </span>
                    <span className="text-[7px] sm:text-[8px] font-sans tracking-[0.22em] uppercase font-semibold text-white/95 mt-0.5 drop-shadow-sm">
                      THE ART OF CARE
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Caption Overlay - Reference Image 2: "SMALL DETAILS. LASTING IMPRESSIONS." */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent pt-12 pb-4 px-6 sm:px-8 z-10 flex items-end">
                <p className="text-[9.5px] sm:text-[10.5px] font-sans font-semibold tracking-[0.22em] uppercase text-white/95 drop-shadow">
                  SMALL DETAILS. LASTING IMPRESSIONS.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
