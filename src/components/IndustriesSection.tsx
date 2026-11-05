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
    title: "Restaurants & Catering",
    description: "Clean tablecloths, napkins, and kitchen uniforms ready for every service.",
  },
  {
    title: "Salons & Spas",
    description: "Soft, fresh towels, robes, and treatment linens for every appointment.",
  },
  {
    title: "Healthcare & Institutions",
    description: "Hygienically processed patient linen, uniforms, and institutional textiles.",
  },
];

export default function IndustriesSection({ onSelectIndustry }: IndustriesSectionProps) {
  return (
    <section id="industries" className="bg-[#f5f3ed] px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-[1200px]">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#8c7549]">Industries we serve</p>
        <h2 className="mb-8 font-serif text-4xl text-[#102f3a]">Care built around your operation</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry) => (
            <button
              key={industry.title}
              type="button"
              onClick={() => onSelectIndustry(industry.title)}
              className="group relative border border-[#b49a68]/30 bg-white p-6 text-left transition duration-300 before:absolute before:inset-x-0 before:top-0 before:h-1 before:origin-left before:scale-x-0 before:bg-[#b49a68] before:transition-transform hover:-translate-y-1 hover:border-[#b49a68] hover:shadow-[0_16px_34px_rgba(38,11,61,0.1)] hover:before:scale-x-100"
            >
              <span className="font-semibold text-[#102f3a] transition-colors group-hover:text-[#8c7549]">{industry.title}</span>
              <span className="mt-3 block text-sm text-[#51616a]">{industry.description}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
