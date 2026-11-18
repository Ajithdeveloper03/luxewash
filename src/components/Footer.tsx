"use client";

import React, { useState } from "react";
import Image from "next/image";
import { assetPath } from "@/lib/site";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Sparkles,
  CheckCircle,
} from "lucide-react";
import { FacebookIcon, InstagramIcon, LinkedinIcon, TwitterIcon } from "./SocialIcons";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer id="contact" className="bg-[#4b2c69] text-[#d9c9e8] pt-16 pb-8 border-t border-[#5d3a7a]/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#5d3a7a]/60">
          
          {/* Brand Column (Col span 4) */}
          <div className="lg:col-span-4 space-y-5">
            {/* Logo on white pill card so Reference 2 logo renders flawlessly */}
            <div className="inline-block bg-white px-4 py-2 rounded-2xl shadow-lg border border-[#d9c9e8]">
              <div className="relative h-12 w-48">
                <Image
                  src={assetPath("/images/luxewash-logo.jpg")}
                  alt="LUXE WASH Premium Laundry Care"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#b7c6bc]/80 leading-relaxed max-w-sm">
              LUXE WASH is the gold standard in premium garment care. From everyday organic wash & fold to heirloom gown restoration, our certified specialists ensure your clothes look flawless, feel soft, and last longer.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[#4b2c69] border border-[#39204f] flex items-center justify-center text-[#c3addb] hover:bg-[#a98ac7] hover:text-[#4b2c69] transition-all"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[#4b2c69] border border-[#39204f] flex items-center justify-center text-[#c3addb] hover:bg-[#a98ac7] hover:text-[#4b2c69] transition-all"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[#4b2c69] border border-[#39204f] flex items-center justify-center text-[#c3addb] hover:bg-[#a98ac7] hover:text-[#4b2c69] transition-all"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[#4b2c69] border border-[#39204f] flex items-center justify-center text-[#c3addb] hover:bg-[#a98ac7] hover:text-[#4b2c69] transition-all"
                aria-label="Twitter"
              >
                <TwitterIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column (Col span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-black uppercase tracking-wider text-[#a98ac7]">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-[#b7c6bc]">
              <li>
                <Link href="#hero" className="hover:text-[#c3addb] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#who-we-are" className="hover:text-[#c3addb] transition-colors">
                  Who We Are
                </Link>
              </li>
              <li>
                <Link href="#how-it-works" className="hover:text-[#c3addb] transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-[#c3addb] transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="#testimonials" className="hover:text-[#c3addb] transition-colors">
                  Client Reviews
                </Link>
              </li>
              <li>
                <Link href="#faq" className="hover:text-[#c3addb] transition-colors">
                  FAQ & Policies
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Column (Col span 3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-black uppercase tracking-wider text-[#a98ac7]">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-xs text-[#b7c6bc]">
              <li>
                <Link href="#services" className="hover:text-[#c3addb] transition-colors">
                  Artisanal Wash & Fold
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-[#c3addb] transition-colors">
                  Executive Dry Cleaning
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-[#c3addb] transition-colors">
                  Italian Steam Pressing
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-[#c3addb] transition-colors">
                  Curtains & Bedding Sanitization
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-[#c3addb] transition-colors">
                  Wedding Gown Preservation
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-[#c3addb] transition-colors">
                  Leather, Suede & Shoe Spa
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter Column (Col span 3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-black uppercase tracking-wider text-[#a98ac7]">
              Contact Concierge
            </h4>

            <div className="space-y-3 text-xs text-[#b7c6bc]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#a98ac7] flex-shrink-0 mt-0.5" />
                <span>450 Prestige Boulevard, Luxury Suite 100, City Center</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#a98ac7] flex-shrink-0" />
                <a href="tel:+18005893927" className="hover:text-[#c3addb] font-bold">
                  +1 (800) 589-3927 (24/7 Hotline)
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#a98ac7] flex-shrink-0" />
                <span>concierge@luxewash.com</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#a98ac7] flex-shrink-0" />
                <span>Mon – Sat: 7:30 AM – 9:00 PM</span>
              </div>
            </div>

            {/* Newsletter input */}
            <div className="pt-2">
              <div className="text-[11px] font-bold text-white mb-2">
                Subscribe for Laundry Tips & Promo Codes:
              </div>
              {subscribed ? (
                <div className="text-xs text-[#c3addb] flex items-center gap-1.5 p-2 rounded-xl bg-[#5d3a7a]/60 border border-[#6e5685]">
                  <CheckCircle className="w-3.5 h-3.5 text-[#a98ac7]" />
                  <span>Subscribed! Check your inbox for $10 voucher.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center gap-1.5">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address..."
                    className="w-full px-3 py-2 rounded-xl bg-[#4b2c69] border border-[#39204f] text-xs text-white placeholder-[#80669a] focus:outline-none focus:border-[#a98ac7]"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#a98ac7] to-[#a98ac7] text-[#4b2c69] hover:from-[#c3addb] hover:to-[#9272b2] font-bold transition-colors flex-shrink-0"
                    aria-label="Subscribe"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#80669a]">
          <div>
            © 2026 <strong>LUXE WASH</strong>. All Rights Reserved. Master Fabric & Couture Care.
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-[#c3addb]">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-[#c3addb]">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-[#c3addb]">Re-Wash Guarantee</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
