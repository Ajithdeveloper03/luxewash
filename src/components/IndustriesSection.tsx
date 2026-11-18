"use client";

interface IndustriesSectionProps {
  onSelectIndustry: (industry: string) => void;
}

const industries = [
  {
    title: "Hotels & Resorts",
    description: "Crisp bed linen, fresh towels, and guest-ready room textiles on schedule.",
  },
  {
    title: "Healthcare & Institutions",
    description: "Hygienically processed patient linen, uniforms, and institutional textiles.",
  },
  {
    title: "Uniforms & Workwear",
    description: "Scheduled bulk laundry care for staff uniforms, workwear, and business textiles.",
  },
  {
    title: "Residences",
    description: "Laundry care for residential customers, with convenient pickup for bedding, towels, and everyday garments.",
  },
];

export default function IndustriesSection({ onSelectIndustry }: IndustriesSectionProps) {
  return (
    <section id="industries" className="bg-[#fff9e7] px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-[1200px]">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#8c68b2]">Industries we serve</p>
        <h2 className="mb-8 font-serif text-4xl text-[#4b2c69]">Care built around <span className="heading-mark-yellow">your operation</span></h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, index) => (
            <button
              key={industry.title}
              type="button"
              onClick={() => onSelectIndustry(industry.title)}
              className={`group relative border p-6 text-left transition duration-300 before:absolute before:inset-x-0 before:top-0 before:h-1 before:origin-left before:transition-transform hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(38,11,61,0.1)] ${
                index % 2 === 0
                  ? "border-[#f4c84a] bg-[#fff3c9] before:scale-x-100 before:bg-[#f4c84a] hover:bg-[#ffedaa]"
                  : "border-[#c3addb] bg-[#eadcf7] before:scale-x-100 before:bg-[#a98ac7] hover:bg-[#e2d0f2]"
              }`}
            >
              <span className="block font-semibold text-[#4b2c69] transition-colors group-hover:text-[#8c68b2]">{industry.title}</span>
              <span className="mt-3 block text-sm text-[#665c70]">{industry.description}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
