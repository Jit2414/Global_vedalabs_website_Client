"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { NAV_ITEMS } from "@/data/siteData";

interface NavbarProps {
  onSelectInterest?: (interest: string) => void;
}

export default function Navbar({ onSelectInterest }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
    setDropdownOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 border-b border-[#FECB00]/30 ${
        scrolled ? "bg-black/95 backdrop-blur-md" : "bg-black/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Left: Gold Lion-inspired Logo + GLOBALVEDA LABS */}
          <Link
            href="#home"
            onClick={handleLinkClick}
            className="flex items-center gap-3 shrink-0 group focus:outline-none"
            aria-label="GlobalVeda Labs Home"
          >
            <div className="relative h-11 w-14 border border-[#FECB00]/40 bg-black p-1 overflow-hidden transition-colors group-hover:border-[#FECB00]">
              <Image
                src="/globalveda-logo.png"
                alt="GlobalVeda Labs Lion Crest"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl sm:text-2xl font-extrabold tracking-[0.14em] text-white group-hover:text-[#FECB00] transition-colors">
                GLOBALVEDA
              </span>
              <span className="font-mono-tech text-[10px] font-semibold tracking-[0.38em] text-[#FECB00] uppercase mt-0.5">
                LABS
              </span>
            </div>
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-5 2xl:gap-6"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-expanded={dropdownOpen}
                    className="flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#B5B5B5] hover:text-[#FECB00] transition-colors py-2 cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-[#FECB00] transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute left-0 top-full pt-2 w-60 z-50">
                      <div className="bg-[#0A0A0A] border border-[#FECB00]/40 p-2 shadow-2xl">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={handleLinkClick}
                            className="group flex items-center justify-between px-3 py-2.5 text-xs font-medium text-white hover:bg-[#FECB00] hover:text-black transition-colors"
                          >
                            <span>{sub.label}</span>
                            {sub.tag && (
                              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#FECB00] group-hover:text-black opacity-80">
                                {sub.tag}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B5B5B5] hover:text-[#FECB00] transition-colors whitespace-nowrap py-2"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Right: Get a Quote CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={() => {
                handleLinkClick();
                onSelectInterest?.("3D Design & Printing");
              }}
              className="hidden sm:inline-flex items-center gap-2 border border-[#FECB00] bg-transparent px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FECB00] hover:bg-[#FECB00] hover:text-black transition-all duration-200 clip-chamfer-sm"
            >
              <span>Get a Quote</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="xl:hidden inline-flex items-center justify-center border border-[#FECB00]/40 bg-[#0A0A0A] p-2.5 text-[#FECB00] hover:border-[#FECB00] transition-colors cursor-pointer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#0A0A0A] border-t border-[#FECB00]/30 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <nav
            className="flex flex-col px-6 py-6 space-y-1"
            aria-label="Mobile Navigation"
          >
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="border-b border-white/10 pb-2">
                <Link
                  href={item.href}
                  onClick={handleLinkClick}
                  className="flex items-center justify-between py-2.5 text-sm font-semibold uppercase tracking-[0.14em] text-white hover:text-[#FECB00] transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#FECB00]" />
                </Link>
                {item.children && (
                  <div className="pl-4 pb-2 space-y-1">
                    {item.children.map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        onClick={handleLinkClick}
                        className="block py-1.5 text-xs text-[#B5B5B5] hover:text-[#FECB00] transition-colors"
                      >
                        — {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="pt-4">
              <a
                href="#contact"
                onClick={() => {
                  handleLinkClick();
                  onSelectInterest?.("3D Design & Printing");
                }}
                className="flex w-full items-center justify-center gap-2 border border-[#FECB00] bg-[#FECB00] px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-black hover:bg-[#D9A900] transition-colors"
              >
                <span>Get a Quote</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
