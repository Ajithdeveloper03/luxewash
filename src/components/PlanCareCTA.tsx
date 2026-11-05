"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

interface PlanCareCTAProps {
  initialIndustry: string;
}

const industries = [
  "Hotels & Resorts",
  "Restaurants & Catering",
  "Salons & Spas",
  "Healthcare & Institutions",
  "Other Business",
];

function matchIndustry(value: string) {
  if (industries.includes(value)) return value;
  if (/hotel|hospitality/i.test(value)) return "Hotels & Resorts";
  if (/restaurant|catering|dining/i.test(value)) return "Restaurants & Catering";
  if (/salon|spa/i.test(value)) return "Salons & Spas";
  if (/health|medical|hospital/i.test(value)) return "Healthcare & Institutions";
  return "Other Business";
}

export default function PlanCareCTA({ initialIndustry }: PlanCareCTAProps) {
  const [industry, setIndustry] = useState(() => matchIndustry(initialIndustry));
  const [submittedDetails, setSubmittedDetails] = useState<Record<string, string> | null>(null);

  useEffect(() => {
    setIndustry(matchIndustry(initialIndustry));
  }, [initialIndustry]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const details = Object.fromEntries(formData.entries());
    setSubmittedDetails(Object.fromEntries(Object.entries(details).map(([key, value]) => [key, String(value)])));
  };

  return (
    <section id="partner-form" className="relative w-full overflow-hidden bg-[#f5f3ed] py-12 text-[#102f3a] sm:py-16">
      <div className="pointer-events-none absolute -left-24 top-1/3 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#ddd0b0]/30 blur-[140px]" />

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="max-w-xl text-left">
          <div className="mb-4 inline-flex items-center gap-2">
            <span className="h-px w-5 bg-[#c6b384]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8c7549]">
              PARTNER WITH LUXEWASH
            </span>
          </div>

          <h2 className="mb-5 font-serif text-[36px] font-medium leading-[1.08] tracking-tight text-[#102f3a] sm:text-[44px] xl:text-[50px]">
            Ready to elevate your commercial linen standard?
          </h2>

          <p className="mb-7 max-w-[540px] text-sm leading-relaxed text-[#ddd0b0]/85 sm:text-base">
            <span className="text-[#51616a]">Tell us about your business and laundry needs. Our team will help plan a reliable linen-care service around your operation.</span>
          </p>

          <div className="flex items-center gap-2 text-xs text-[#51616a] sm:text-sm">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#c6b384]" />
            <span>Your details are used to prepare your commercial service plan.</span>
          </div>
        </div>

        <div className="rounded-xl border border-[#dedbd1] bg-white p-5 text-[#102f3a] shadow-[0_18px_44px_rgba(16,47,58,0.1)] sm:p-7">
          {submittedDetails ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
              <CheckCircle2 className="mb-4 h-12 w-12 text-[#32004b]" />
              <h3 className="font-serif text-2xl font-semibold">Thanks, {submittedDetails.contactName}.</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#51616a]">
                Your enquiry for {submittedDetails.businessName} is ready. We have captured your contact details and {submittedDetails.industry} service requirements.
              </p>
              <button type="button" onClick={() => setSubmittedDetails(null)} className="mt-5 text-sm font-semibold text-[#32004b] underline underline-offset-4">
                Submit another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
              <div className="mb-1 sm:col-span-2">
                <h3 className="font-serif text-2xl font-semibold text-[#102f3a]">Let’s plan your laundry care</h3>
                <p className="mt-1 text-sm text-[#51616a]">Share a few details and we’ll tailor a service plan for your business.</p>
              </div>
              <div>
                <label htmlFor="partner-business" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#51616a]">Business name *</label>
                <input id="partner-business" name="businessName" required autoComplete="organization" placeholder="Your business" className="w-full rounded-md border border-[#dedbd1] bg-white px-3.5 py-3 text-sm outline-none transition focus:border-[#32004b] focus:ring-2 focus:ring-[#32004b]/15" />
              </div>
              <div>
                <label htmlFor="partner-contact" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#51616a]">Contact person *</label>
                <input id="partner-contact" name="contactName" required autoComplete="name" placeholder="Your name" className="w-full rounded-md border border-[#dedbd1] bg-white px-3.5 py-3 text-sm outline-none transition focus:border-[#32004b] focus:ring-2 focus:ring-[#32004b]/15" />
              </div>
              <div>
                <label htmlFor="partner-email" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#51616a]">Business email *</label>
                <input id="partner-email" name="email" type="email" required autoComplete="email" placeholder="you@business.com" className="w-full rounded-md border border-[#dedbd1] bg-white px-3.5 py-3 text-sm outline-none transition focus:border-[#32004b] focus:ring-2 focus:ring-[#32004b]/15" />
              </div>
              <div>
                <label htmlFor="partner-phone" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#51616a]">Phone number *</label>
                <input id="partner-phone" name="phone" type="tel" required autoComplete="tel" placeholder="Your phone number" className="w-full rounded-md border border-[#dedbd1] bg-white px-3.5 py-3 text-sm outline-none transition focus:border-[#32004b] focus:ring-2 focus:ring-[#32004b]/15" />
              </div>
              <div>
                <label htmlFor="partner-industry" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#51616a]">Industry *</label>
                <select id="partner-industry" name="industry" required value={industry} onChange={(event) => setIndustry(event.target.value)} className="w-full rounded-md border border-[#dedbd1] bg-white px-3.5 py-3 text-sm outline-none transition focus:border-[#32004b] focus:ring-2 focus:ring-[#32004b]/15">
                  {industries.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="partner-volume" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#51616a]">Weekly laundry volume</label>
                <select id="partner-volume" name="weeklyVolume" defaultValue="" className="w-full rounded-md border border-[#dedbd1] bg-white px-3.5 py-3 text-sm outline-none transition focus:border-[#32004b] focus:ring-2 focus:ring-[#32004b]/15">
                  <option value="">Select an estimate</option>
                  <option>Under 500 lbs</option>
                  <option>500–2,000 lbs</option>
                  <option>2,000–8,000 lbs</option>
                  <option>8,000+ lbs</option>
                </select>
              </div>
              <button type="submit" className="brand-button-gold mt-1 inline-flex items-center justify-center gap-2 rounded-md border px-5 py-3.5 text-sm font-bold sm:col-span-2">
                Send enquiry <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
