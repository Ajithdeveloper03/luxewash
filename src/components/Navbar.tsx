"use client";

import Link from "next/link";
import Image from "next/image";
import { assetPath } from "@/lib/site";

interface NavbarProps {
  onOpenPlanCare: (industry?: string) => void;
}

export default function Navbar({ onOpenPlanCare }: NavbarProps) {
  return (
    <header className="absolute left-0 right-0 top-0 z-50 bg-gradient-to-b from-white/95 via-white/70 to-transparent py-3 sm:py-5">
      <div className="relative mx-auto flex min-h-12 max-w-[1380px] items-center justify-between px-4 sm:min-h-14 sm:px-8">
        <Link href="#facility" className="relative z-10 shrink-0" aria-label="Luxewash home">
          <Image src={assetPath("/images/logo-2.png")} alt="Luxewash" width={210} height={68} className="h-12 w-auto object-contain object-left sm:h-16" priority />
        </Link>
        <nav className="hidden items-center gap-10 text-base font-semibold text-[#4b2c69] xl:flex [&>a]:transition-colors [&>a:hover]:text-[#8c68b2]">
          <Link href="#facility">Home</Link>
          <Link href="#approach">About Us</Link>
          <Link href="#hospitality">Hospitality</Link>
          <Link href="#industries">Industries</Link>
          <Link href="#services">Services</Link>
          <Link href="#testimonials">Testimonials</Link>
          <button type="button" onClick={() => onOpenPlanCare()} className="brand-button rounded border px-5 py-3 text-base transition-colors">
            Plan Your Care
          </button>
        </nav>
        <button type="button" onClick={() => onOpenPlanCare()} className="brand-button ml-auto whitespace-nowrap rounded border px-2.5 py-2 text-[10px] font-semibold sm:px-4 sm:py-3 sm:text-sm xl:hidden">
          Plan Your Care
        </button>
      </div>
    </header>
  );
}
