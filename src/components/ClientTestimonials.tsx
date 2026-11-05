"use client";

import React from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { assetPath } from "@/lib/site";

export default function ClientTestimonials() {
  const testimonials = [
    {
      quote:
        "Switching our hotel linen care to LuxeWash transformed our guest satisfaction scores. Our high-thread count sateen sheets return crisp, fragrant, and meticulously folded every single morning.",
      author: "Elena Rostova",
      role: "Director of Housekeeping",
      property: "The Grand Regent Boutique Hotel",
      image: "/images/hotel-bedroom-hero.jpg",
      imageAlt: "Guest-ready hotel bedroom",
    },
    {
      quote:
        "In fine dining, tablecloth stains and uneven pressing can ruin a service. LuxeWash's stain rejection rate is less than 0.2%, and their emergency split-shift delivery saved our gala weekend.",
      author: "Chef Marcus Vance",
      role: "Proprietor & Culinary Director",
      property: "L'Avenir Brasserie & Wine Bar",
      image: "/images/fresh-folded.jpg",
      imageAlt: "Freshly folded hospitality linen",
    },
    {
      quote:
        "Our spa linens require strict organic eco-detergents and plush softness that resists fiber stiffening. LuxeWash handles over 8,000 towels monthly with flawless consistency.",
      author: "Serena Thorne",
      role: "Managing Director",
      property: "Aura Thermal Wellness Spa",
      image: "/images/who-we-are-basket.jpg",
      imageAlt: "Fresh spa towels in a laundry basket",
    },
  ];

  return (
    <section id="testimonials" className="w-full overflow-hidden border-b border-[#1c4a55] bg-[#102f3a] py-10 sm:py-14">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        
        {/* Header */}
        <div className="max-w-2xl mb-6 sm:mb-8">
          <div className="flex items-center gap-2 mb-3">
            <span className="h-[1.5px] w-5 bg-[#c6b384]" />
            <span className="text-[11px] font-sans font-semibold tracking-[0.24em] uppercase text-[#c6b384]">
              TESTED IN HOSPITALITY
            </span>
          </div>

          <h2 className="font-serif text-[34px] sm:text-[42px] leading-[1.1] text-white font-medium tracking-tight">
            Trusted by the city&apos;s leading establishments
          </h2>
          <p className="mt-3 text-sm text-[#ddd0b0]/70">Real results from teams that cannot compromise on presentation.</p>
        </div>

        <div className="testimonial-marquee">
          <div className="testimonial-track">
            {[...testimonials, ...testimonials].map((t, idx) => (
            <div
              key={`${t.author}-${idx}`}
              className="flex h-[285px] w-[min(82vw,390px)] shrink-0 flex-col justify-between rounded-sm border border-white/15 bg-white/[0.08] p-6 shadow-lg backdrop-blur-sm sm:h-[300px] sm:p-7"
            >
              <div className="mb-1 flex items-center gap-1" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, starIndex) => (
                  <Star key={starIndex} className="h-3.5 w-3.5 fill-[#c6b384] text-[#c6b384]" aria-hidden="true" />
                ))}
              </div>
              <div>
                <span className="font-serif text-4xl leading-none text-[#c6b384] select-none block mb-2">
                  “
                </span>
                <p className="font-serif text-[16px] leading-[1.45] text-[#f5f3ed] italic font-normal">
                  {t.quote}
                </p>
              </div>

              <div className="flex items-center gap-3 border-t border-white/15 pt-3">
                <Image
                  src={assetPath(t.image)}
                  alt={t.imageAlt}
                  width={44}
                  height={44}
                  className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-white/25"
                />
                <div className="min-w-0">
                  <div className="truncate font-sans text-[13px] font-semibold text-white">
                    {t.author}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-[#c6b384]">
                    {t.role}
                  </div>
                  <div className="truncate text-[11px] text-[#ddd0b0]/60">
                    {t.property}
                  </div>
                </div>
              </div>
            </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
