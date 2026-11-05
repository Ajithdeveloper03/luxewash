"use client";

import React, { useState } from "react";
import { Sparkles, ArrowRight, CheckCircle2, ShieldCheck, Tag, Clock } from "lucide-react";

interface FinalCTAProps {
  onOpenBooking: () => void;
}

export default function FinalCTA({ onOpenBooking }: FinalCTAProps) {
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [selectedService, setSelectedService] = useState("Artisanal Wash & Fold");
  const [submitted, setSubmitted] = useState(false);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneOrEmail.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        onOpenBooking();
      }, 1200);
    }
  };

  return (
    <section className="py-20 lg:py-24 bg-gradient-to-b from-[#102f3a] via-[#102f3a] to-[#102f3a] text-white relative overflow-hidden">
      {/* Background radial matrix */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-[#356b71]/15 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#b49a68_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative rounded-3xl p-8 sm:p-14 bg-gradient-to-br from-[#123743] via-[#102f3a] to-[#102f3a] border-2 border-[#b49a68]/70 shadow-2xl shadow-[#102f3a]/80 text-center">
          
          {/* Top Promotional Promo Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#b49a68] to-[#b49a68] text-[#102f3a] text-xs font-black uppercase tracking-wider mb-6 shadow-md shadow-[#b49a68]/30">
            <Tag className="w-3.5 h-3.5" />
            <span>LIMITED TIME: 20% OFF YOUR FIRST ORDER</span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight mb-4">
            Never Spend Another Weekend <br className="hidden sm:inline" />
            Doing Laundry Again.
          </h2>

          <p className="text-[#d8ded3]/90 text-sm sm:text-base max-w-2xl mx-auto mb-10 leading-relaxed">
            Join over 25,000 discerning residents and professionals who enjoy immaculate, fresh garments delivered directly to their doorstep in 24 hours.
          </p>

          {/* Quick Action Form or Success Confirmation */}
          {submitted ? (
            <div className="p-6 rounded-2xl bg-[#123743]/90 border border-[#b49a68] text-[#ddd0b0] max-w-md mx-auto animate-in zoom-in-95 duration-300">
              <CheckCircle2 className="w-10 h-10 text-[#c6b384] mx-auto mb-2" />
              <h4 className="text-lg font-bold text-white">Promo Code LUXE20 Applied!</h4>
              <p className="text-xs text-[#d8ded3] mt-1">
                Opening your booking calendar now...
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleQuickSubmit}
              className="max-w-2xl mx-auto flex flex-col sm:flex-row items-center gap-3 bg-[#102f3a]/80 p-2.5 rounded-3xl border border-[#285c65]/60 shadow-inner"
            >
              <div className="w-full sm:w-1/2">
                <input
                  type="text"
                  required
                  value={phoneOrEmail}
                  onChange={(e) => setPhoneOrEmail(e.target.value)}
                  placeholder="Enter Phone Number or Email..."
                  className="w-full px-5 py-3.5 rounded-full bg-[#102f3a] border border-[#1c4a55] text-xs sm:text-sm text-white placeholder-[#6b9691] focus:outline-none focus:border-[#b49a68]"
                />
              </div>

              <div className="w-full sm:w-1/2 flex items-center gap-2">
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-full bg-[#102f3a] border border-[#1c4a55] text-xs text-[#d8ded3] focus:outline-none focus:border-[#b49a68] cursor-pointer"
                >
                  <option value="Artisanal Wash & Fold">Wash & Fold ($2.50/lb)</option>
                  <option value="Executive Couture Dry Cleaning">Dry Cleaning ($9.50/item)</option>
                  <option value="Italian Hand Steam Pressing">Steam Pressing ($4.00/pc)</option>
                  <option value="Luxury Duvet & Bedding">Bedding Care ($24.00)</option>
                </select>

                <button
                  type="submit"
                  className="flex-shrink-0 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#b49a68] to-[#b49a68] hover:from-[#c6b384] hover:to-[#aa9161] text-[#102f3a] font-black text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-md shadow-[#b49a68]/20 hover:scale-105"
                >
                  <span>Book</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}

          {/* Trust Guarantees */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-xs text-[#b7c6bc]">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#b49a68]" />
              <span>100% Satisfaction Re-wash Pledge</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#6b9691]" />
              <span>Free 24h Doorstep Pickup & Delivery</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#b49a68]" />
              <span>Zero Toxic Perc Chemicals</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
