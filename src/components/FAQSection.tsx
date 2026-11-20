"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How does LuxeWash prevent textile loss and mix-ups?",
      a: "Every client inventory is handled in segregated, dedicated clean-transport laundry cages. For larger commercial partners, we provide discreet heat-seal matrix barcode or passive RFID tracking chips on all high-rotation bed sheets and uniforms, offering 100% accountability on piece counts.",
    },
    {
      q: "How does residential laundry collection work?",
      a: "We arrange convenient collection and delivery schedules for residential customers. Timing and service frequency are planned around your laundry volume and routine.",
    },
    {
      q: "Do you handle specialized stains and delicate luxury fabrics?",
      a: "Yes. Our facility features an artisanal pre-spotting and stain-reclamation lab staffed by textile technicians. We safely eliminate red wine, culinary oils, cosmetic makeup, and biological stains from Egyptian cotton, Belgian linen, and silk blends without fiber degradation.",
    },
    {
      q: "How are commercial rates structured?",
      a: "We offer both transparent per-pound pricing (weighed on certified scales upon intake) and flat per-item menu rates (e.g. per duvet cover, per tablecloth). All rates include pickup, delivery, sanitization, pressing, and sterile protective wrapping.",
    },
    {
      q: "Can we trial your services before entering a seasonal contract?",
      a: "Absolutely. We encourage prospective hotels, restaurants, and medical centers to conduct a complimentary 1-week pilot wash with up to 300 lbs of linens to evaluate our cleanliness, finishing, and logistics first-hand.",
    },
  ];

  return (
    <section id="faq" className="w-full bg-[#f7f3fb] py-6 sm:py-9 border-b border-[#e4d9ee]">
      <div className="max-w-[980px] mx-auto px-5 sm:px-8">
        
        {/* Header */}
        <div className="text-center mb-4 sm:mb-6">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-4 h-[1.5px] bg-[#8c68b2]" />
            <span className="text-[11px] font-sans font-semibold tracking-[0.24em] uppercase text-[#8c68b2]">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <span className="w-4 h-[1.5px] bg-[#8c68b2]" />
          </div>

          <h2 className="font-serif text-[34px] sm:text-[42px] leading-[1.1] text-[#4b2c69] font-medium tracking-tight">
            B2B &amp; Residential Laundry FAQs
          </h2>
        </div>

        {/* Accordion list */}
        <div className="divide-y divide-[#e4d9ee] border-t border-b border-[#e4d9ee]">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="py-4 sm:py-5 cursor-pointer group"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-[16px] sm:text-[18px] font-medium text-[#4b2c69] group-hover:text-[#8c68b2] transition-colors pr-4">
                    {faq.q}
                  </h3>
                  <div className="p-1 rounded text-[#8c68b2] group-hover:bg-[#f0e8f7]/70 transition-colors flex-shrink-0">
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </div>

                {isOpen && (
                  <div className="mt-3 text-[14px] sm:text-[15px] leading-relaxed text-[#665c70] pr-8 text-justify animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
