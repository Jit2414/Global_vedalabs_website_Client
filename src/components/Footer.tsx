import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#FECB00]/20">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-5">
            <Link href="#home" className="inline-flex items-center gap-3">
              <div className="relative h-12 w-16 border border-[#FECB00]/40 bg-black p-1">
                <Image
                  src="/globalveda-logo.png"
                  alt="GlobalVeda Labs Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl font-extrabold tracking-[0.14em] text-white">
                  GLOBALVEDA
                </span>
                <span className="font-mono-tech text-[10px] font-semibold tracking-[0.38em] text-[#FECB00] uppercase mt-1">
                  LABS
                </span>
              </div>
            </Link>

            <p className="max-w-sm text-sm text-[#B5B5B5] leading-relaxed">
              Building possibilities through technology, creativity, and innovation.
            </p>

            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#FECB00]">
              TRANSFORMING IDEAS INTO REALITY.
            </p>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono-tech text-xs font-bold uppercase tracking-[0.22em] text-[#FECB00]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B5B5B5]">
              <li>
                <Link href="#about" className="hover:text-[#FECB00] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="#vertical-3d"
                  className="hover:text-[#FECB00] transition-colors"
                >
                  3D Design &amp; Printing
                </Link>
              </li>
              <li>
                <Link
                  href="#vertical-drone"
                  className="hover:text-[#FECB00] transition-colors"
                >
                  Drone Technology
                </Link>
              </li>
              <li>
                <Link
                  href="#vertical-ai-agri"
                  className="hover:text-[#FECB00] transition-colors"
                >
                  AI &amp; Smart Agriculture
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-[#FECB00] transition-colors">
                  Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Learn */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono-tech text-xs font-bold uppercase tracking-[0.22em] text-[#FECB00]">
              Learn
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B5B5B5]">
              <li>
                <Link
                  href="#education"
                  className="hover:text-[#FECB00] transition-colors"
                >
                  Education &amp; Training
                </Link>
              </li>
              <li>
                <Link
                  href="#education"
                  className="hover:text-[#FECB00] transition-colors"
                >
                  Workshops
                </Link>
              </li>
              <li>
                <Link
                  href="#education"
                  className="hover:text-[#FECB00] transition-colors"
                >
                  Courses
                </Link>
              </li>
            </ul>
          </div>

          {/* Business */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono-tech text-xs font-bold uppercase tracking-[0.22em] text-[#FECB00]">
              Business
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B5B5B5]">
              <li>
                <Link
                  href="#franchise"
                  className="hover:text-[#FECB00] transition-colors"
                >
                  Franchise
                </Link>
              </li>
              <li>
                <Link
                  href="#franchise"
                  className="hover:text-[#FECB00] transition-colors"
                >
                  Partnerships
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-[#FECB00] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>

            <div className="pt-3">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/50 mb-2">
                SOCIAL PLACEHOLDERS
              </p>
              <div className="flex flex-wrap gap-2">
                {["LinkedIn", "Instagram", "YouTube", "X"].map((social) => (
                  <a
                    key={social}
                    href="#contact"
                    className="border border-white/15 px-2.5 py-1 text-[11px] font-mono-tech text-[#B5B5B5] hover:border-[#FECB00] hover:text-[#FECB00] transition-colors"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B5B5B5]">
          <p>© {new Date().getFullYear()} GLOBALVEDA LABS. All rights reserved.</p>
          <p className="font-mono-tech uppercase tracking-[0.18em] text-[#FECB00]">
            TECHNOLOGY. INNOVATION. POSSIBILITY.
          </p>
        </div>
      </div>
    </footer>
  );
}
