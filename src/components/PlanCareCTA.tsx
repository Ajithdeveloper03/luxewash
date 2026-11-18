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
  "Residences",
  "Other Business",
];

function matchIndustry(value: string) {
  if (industries.includes(value)) return value;
  if (/hotel|hospitality/i.test(value)) return "Hotels & Resorts";
  if (/restaurant|catering|dining/i.test(value)) return "Restaurants & Catering";
  if (/salon|spa/i.test(value)) return "Salons & Spas";
  if (/health|medical|hospital/i.test(value)) return "Healthcare & Institutions";
  if (/residen|home|residence/i.test(value)) return "Residences";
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
    <section id="partner-form" className="relative w-full overflow-hidden bg-[#f7f3fb] py-12 text-[#4b2c69] sm:py-16">
      <div className="pointer-events-none absolute -left-24 top-1/3 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#e8ddf2]/30 blur-[140px]" />

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="max-w-xl text-left">
          <div className="mb-4 inline-flex items-center gap-2">
            <span className="h-px w-5 bg-[#c3addb]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8c68b2]">
              PARTNER WITH LUXEWASH
            </span>
          </div>

          <h2 className="mb-5 font-serif text-[36px] font-medium leading-[1.08] tracking-tight text-[#4b2c69] sm:text-[44px] xl:text-[50px]">
            Ready for a more reliable <span className="heading-mark-lilac">B2B laundry</span> partner?
          </h2>

          <p className="mb-7 max-w-[540px] text-sm leading-relaxed text-[#e8ddf2]/85 sm:text-base">
            <span className="text-[#665c70]">Tell us about your business and laundry needs. Residential service is available as well.</span>
          </p>

          <div className="flex items-center gap-2 text-xs text-[#665c70] sm:text-sm">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#c3addb]" />
            <span>Your details help us prepare a laundry service plan.</span>
          </div>
        </div>

        <div className="rounded-xl border border-[#e4d9ee] bg-white p-5 text-[#4b2c69] shadow-[0_18px_44px_rgba(75,44,105,0.1)] sm:p-7">
          {submittedDetails ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
              <CheckCircle2 className="mb-4 h-12 w-12 text-[#4b2c69]" />
              <h3 className="font-serif text-2xl font-semibold">Thanks, {submittedDetails.contactName}.</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#665c70]">
                Your enquiry for {submittedDetails.businessName} is ready. We have captured your contact details and {submittedDetails.industry} laundry needs.
              </p>
              <button type="button" onClick={() => setSubmittedDetails(null)} className="mt-5 text-sm font-semibold text-[#4b2c69] underline underline-offset-4">
                Submit another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
              <div className="mb-1 sm:col-span-2">
                <h3 className="font-serif text-2xl font-semibold text-[#4b2c69]">Let’s plan your laundry service</h3>
                <p className="mt-1 text-sm text-[#665c70]">Share a few details and we’ll tailor a collection plan for you.</p>
              </div>
              <div>
                <label htmlFor="partner-business" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#665c70]">Business / residence name *</label>
                <input id="partner-business" name="businessName" required autoComplete="organization" placeholder="Business or residence name" className="w-full rounded-md border border-[#e4d9ee] bg-white px-3.5 py-3 text-sm outline-none transition focus:border-[#4b2c69] focus:ring-2 focus:ring-[#4b2c69]/15" />
              </div>
              <div>
                <label htmlFor="partner-contact" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#665c70]">Contact person *</label>
                <input id="partner-contact" name="contactName" required autoComplete="name" placeholder="Your name" className="w-full rounded-md border border-[#e4d9ee] bg-white px-3.5 py-3 text-sm outline-none transition focus:border-[#4b2c69] focus:ring-2 focus:ring-[#4b2c69]/15" />
              </div>
              <div>
                <label htmlFor="partner-email" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#665c70]">Email *</label>
                <input id="partner-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="w-full rounded-md border border-[#e4d9ee] bg-white px-3.5 py-3 text-sm outline-none transition focus:border-[#4b2c69] focus:ring-2 focus:ring-[#4b2c69]/15" />
              </div>
              <div>
                <label htmlFor="partner-phone" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#665c70]">Phone number *</label>
                <input id="partner-phone" name="phone" type="tel" required autoComplete="tel" placeholder="Your phone number" className="w-full rounded-md border border-[#e4d9ee] bg-white px-3.5 py-3 text-sm outline-none transition focus:border-[#4b2c69] focus:ring-2 focus:ring-[#4b2c69]/15" />
              </div>
              <div>
                <label htmlFor="partner-industry" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#665c70]">Service type *</label>
                <select id="partner-industry" name="industry" required value={industry} onChange={(event) => setIndustry(event.target.value)} className="w-full rounded-md border border-[#e4d9ee] bg-white px-3.5 py-3 text-sm outline-none transition focus:border-[#4b2c69] focus:ring-2 focus:ring-[#4b2c69]/15">
                  {industries.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="partner-volume" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#665c70]">Weekly laundry volume</label>
                <select id="partner-volume" name="weeklyVolume" defaultValue="" className="w-full rounded-md border border-[#e4d9ee] bg-white px-3.5 py-3 text-sm outline-none transition focus:border-[#4b2c69] focus:ring-2 focus:ring-[#4b2c69]/15">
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
