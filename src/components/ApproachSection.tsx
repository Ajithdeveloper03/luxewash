"use client";

import Image from "next/image";
import { assetPath } from "@/lib/site";
import { ArrowUpRight } from "lucide-react";

interface ApproachSectionProps {
  onOpenPlanCare: () => void;
}

export default function ApproachSection({ onOpenPlanCare }: ApproachSectionProps) {
  const steps = [
    {
      title: "Review your laundry needs",
      details: "Tell us what needs washing, how much you send, and which items need special handling. We agree on the service, schedule, and finishing requirements.",
    },
    {
      title: "Schedule collection",
      details: "We arrange a pickup window that suits you and collect the items for sorting and processing.",
    },
    {
      title: "Wash and finish",
      details: "We sort items by fabric and care instructions, treat stains where needed, then wash, dry, and press or fold them as agreed.",
    },
    {
      title: "Check and deliver",
      details: "We check the finished items, pack them for transport, and return them on the agreed schedule.",
    },
  ];

  return (
    <section id="approach" className="w-full bg-[#f7f3fb] py-10 sm:py-14 border-b border-[#e4d9ee]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        
        {/* Section Header Matching Reference Image 4 */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          {/* Label with dash */}
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-6 h-[1.5px] bg-[#8c68b2]" />
            <span className="text-[11px] sm:text-[12px] font-sans font-semibold tracking-[0.24em] uppercase text-[#8c68b2]">
              THE LUXEWASH APPROACH
            </span>
          </div>

          <h2 className="font-serif text-[38px] sm:text-[48px] xl:text-[54px] leading-[1.08] text-[#4b2c69] font-medium tracking-[-0.02em] mb-4">
            <span>How your laundry is handled</span>
          </h2>

          <p className="text-[14.5px] sm:text-[16px] leading-[1.65] text-[#665c70] max-w-[620px]">
            Here is what happens from the first conversation to the return of your clean laundry.
          </p>
        </div>

        {/* Two Column Content: Left Image Card, Right Numbered Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-start">
          
          {/* Left Visual Illustration Card - Matching Reference Image 4 */}
          <div className="lg:col-span-5 xl:col-span-5">
            <div className="bg-[#e4d9ee]/60 border border-[#e4d9ee] p-5 sm:p-7 rounded-sm shadow-sm">
              <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-[#e4d9ee]">
                <Image
                  src={assetPath("/images/folded-linens-study.jpg")}
                  alt="A study in everyday care, stack of pristine crisp white folded luxury hotel linens"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center hover:scale-103 transition-transform duration-500"
                />
              </div>

              {/* Caption from Reference Image 4 */}
              <div className="pt-4 flex items-center justify-between">
                <span className="text-[9.5px] font-sans font-semibold tracking-[0.22em] uppercase text-[#665e70]">
                  A STUDY IN EVERYDAY CARE · ILLUSTRATION
                </span>
                <span className="w-2 h-2 rounded-full bg-[#8c68b2]" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 xl:col-span-7">
            <ol className="divide-y divide-[#e4d9ee]">
              {steps.map((step, index) => (
                <li key={step.title} className="flex items-start gap-6 py-5 first:pt-2 sm:gap-8 sm:py-6">
                  <span className="shrink-0 pt-0.5 text-xs font-semibold uppercase tracking-wide text-[#755397]">
                    Step {index + 1}
                  </span>
                  <div>
                    <h3 className="mb-1.5 text-[17px] font-medium text-[#4b2c69] sm:text-[19px]">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#665c70]">{step.details}</p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Bottom Consultation Link */}
            <div className="pt-8">
              <button
                onClick={onOpenPlanCare}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4b2c69] hover:text-[#8c68b2] group"
              >
                <span>Request custom operational consultation</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
