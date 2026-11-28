"use client";

import React, { useState } from "react";
import { X, CheckCircle2, ArrowRight } from "lucide-react";
import { siteBasePath } from "@/lib/site";

interface PlanCareModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedIndustry?: string;
}

interface EnquiryDetails {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
}

const serviceTypes = [
  "Hotels & Resorts",
  "Hospitals & Healthcare",
  "Restaurants & Catering",
  "Workwear & Bulk Linen",
  "Homes & Households",
  "Other Business",
];

export default function PlanCareModal({
  isOpen,
  onClose,
  preSelectedIndustry,
}: PlanCareModalProps) {
  const [submittedDetails, setSubmittedDetails] = useState<EnquiryDetails | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const details = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      serviceType: String(formData.get("serviceType") ?? ""),
    };

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch(`${siteBasePath}/api/enquiry/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(details),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "We could not send your enquiry. Please try again.");
      }

      setSubmittedDetails(details);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "We could not send your enquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClassName = "w-full rounded border border-[#e4d9ee] bg-white px-3.5 py-3 text-sm text-[#39204f] outline-none transition focus:border-[#8c68b2] focus:ring-2 focus:ring-[#8c68b2]/20";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#4b2c69]/70 p-4 backdrop-blur-sm animate-fadeIn"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-title"
        className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-xl border border-[#e4d9ee] bg-[#f7f3fb] text-[#4b2c69] shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#e4d9ee] bg-[#f7f3fb] px-5 py-4 sm:px-7">
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8c68b2]">
              LAUNDRY ENQUIRY
            </span>
            <h2 id="enquiry-title" className="mt-1 font-serif text-2xl font-semibold">
              {submittedDetails ? "Thank you" : "Request a call back"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry form"
            className="rounded p-2 text-[#665c70] transition hover:bg-[#f0e8f7] hover:text-[#4b2c69]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submittedDetails ? (
          <div className="space-y-5 p-6 text-center sm:p-8">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#8c68b2]" />
            <div>
              <h3 className="font-serif text-2xl font-semibold">Thanks, {submittedDetails.name}.</h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#665c70]">
                Your enquiry email was sent successfully. Here are the details you submitted:
              </p>
            </div>
            <dl className="mx-auto max-w-md space-y-2 rounded-lg border border-[#e4d9ee] bg-white p-4 text-left text-sm">
              <div className="flex flex-wrap gap-1"><dt className="font-semibold">Service:</dt><dd>{submittedDetails.serviceType}</dd></div>
              <div className="flex flex-wrap gap-1"><dt className="font-semibold">Name:</dt><dd>{submittedDetails.name}</dd></div>
              <div className="flex flex-wrap gap-1"><dt className="font-semibold">Phone:</dt><dd>{submittedDetails.phone}</dd></div>
              <div className="flex flex-wrap gap-1"><dt className="font-semibold">Email:</dt><dd>{submittedDetails.email}</dd></div>
            </dl>
            <button
              type="button"
              onClick={onClose}
              className="rounded bg-[#4b2c69] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#39204f]"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-7">
            <p className="text-sm leading-relaxed text-[#665c70]">
              Leave your contact details and choose the service you’re interested in.
            </p>

            <div>
              <label htmlFor="enquiry-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#39204f]">Name *</label>
              <input id="enquiry-name" name="name" type="text" autoComplete="name" required placeholder="Your name" className={inputClassName} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="enquiry-phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#39204f]">Phone *</label>
                <input id="enquiry-phone" name="phone" type="tel" autoComplete="tel" required placeholder="Your phone number" className={inputClassName} />
              </div>
              <div>
                <label htmlFor="enquiry-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#39204f]">Email *</label>
                <input id="enquiry-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" className={inputClassName} />
              </div>
            </div>

            <div>
              <label htmlFor="enquiry-service" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#39204f]">Service type *</label>
              <select
                id="enquiry-service"
                name="serviceType"
                defaultValue={serviceTypes.includes(preSelectedIndustry ?? "") ? preSelectedIndustry : ""}
                required
                className={inputClassName}
              >
                <option value="" disabled>Select a service</option>
                {serviceTypes.map((service) => <option key={service} value={service}>{service}</option>)}
              </select>
            </div>

            {submitError && (
              <p role="alert" className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="brand-button flex w-full items-center justify-center gap-2 rounded border py-3.5 text-sm font-semibold transition"
            >
              <span>{isSubmitting ? "Sending…" : "Send enquiry"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
