"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Cpu, Globe2, GraduationCap, Printer } from "lucide-react";
import { FRANCHISE_OPPORTUNITIES } from "@/data/siteData";

interface FranchiseAndCtaSectionProps {
  onSelectInterest?: (interest: string) => void;
}

const FRANCHISE_ICONS = [Printer, GraduationCap, Building2, Cpu, Globe2];

export default function FranchiseAndCtaSection({
  onSelectInterest,
}: FranchiseAndCtaSectionProps) {
  return (
    <>
      {/* SECTION 12: FRANCHISE / PARTNER WITH US */}
      <section
        id="franchise"
        className="bg-[#0A0A0A] py-24 lg:py-32 border-b border-[#FECB00]/20"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Intro */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#FECB00]" />
                <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.28em] text-[#FECB00]">
                  FRANCHISE &amp; PARTNERSHIPS
                </span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase leading-[0.98] tracking-tight text-white">
                BUILD THE TECHNOLOGY ECOSYSTEM{" "}
                <span className="text-[#FECB00]">WITH US.</span>
              </h2>

              <p className="text-base sm:text-lg text-[#B5B5B5] leading-relaxed">
                Be part of a growing ecosystem focused on technology, innovation,
                education, digital fabrication, and future-ready solutions.
              </p>

              <div className="pt-2">
                <a
                  href="#contact"
                  onClick={() => onSelectInterest?.("Franchise / Partnership")}
                  className="inline-flex items-center gap-3 bg-[#FECB00] px-7 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-black hover:bg-[#D9A900] transition-colors clip-chamfer-sm"
                >
                  <span>Explore Partnership Opportunities</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right Opportunities Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FRANCHISE_OPPORTUNITIES.map((opp, idx) => {
                const Icon = FRANCHISE_ICONS[idx % FRANCHISE_ICONS.length];
                return (
                  <motion.div
                    key={opp.code}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className={`bg-black border border-[#FECB00]/25 p-6 hover:border-[#FECB00] transition-colors ${
                      idx === FRANCHISE_OPPORTUNITIES.length - 1 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <Icon className="h-5 w-5 text-[#FECB00]" />
                      <span className="font-mono-tech text-[11px] text-[#FECB00]/75">
                        {opp.code}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                      {opp.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#B5B5B5] leading-relaxed">
                      {opp.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13: FINAL CALL-TO-ACTION */}
      <section className="relative bg-black py-24 lg:py-32 border-b border-[#FECB00]/20 overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid opacity-70 pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="border border-[#FECB00]/50 bg-[#0A0A0A] p-8 sm:p-14 lg:p-20 clip-chamfer-lg gold-glow-subtle"
          >
            <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.28em] text-[#FECB00] mb-4">
              READY TO COLLABORATE
            </p>

            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black uppercase leading-[0.95] tracking-tight text-white">
              HAVE AN IDEA?
              <span className="block text-[#FECB00] mt-2">LET&apos;S BUILD IT.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-[#B5B5B5] leading-relaxed">
              Whether you want to create a product, learn a new technology, build a
              project, or explore a business opportunity, let&apos;s bring your idea to
              life.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#contact"
                onClick={() => onSelectInterest?.("3D Design & Printing")}
                className="inline-flex items-center gap-3 bg-[#FECB00] px-8 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-black hover:bg-[#D9A900] transition-colors clip-chamfer-sm"
              >
                <span>Start Your Project</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                onClick={() => onSelectInterest?.("Other")}
                className="inline-flex items-center gap-3 border border-[#FECB00] bg-black px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#FECB00] hover:bg-[#FECB00] hover:text-black transition-colors clip-chamfer-sm"
              >
                <span>Contact GlobalVeda</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
