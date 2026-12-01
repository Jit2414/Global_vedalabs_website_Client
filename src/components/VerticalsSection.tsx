"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckSquare } from "lucide-react";
import { VERTICALS } from "@/data/siteData";

interface VerticalsSectionProps {
  onSelectInterest?: (interest: string) => void;
}

export default function VerticalsSection({ onSelectInterest }: VerticalsSectionProps) {
  const interestMap: Record<string, string> = {
    "vertical-3d": "3D Design & Printing",
    "vertical-drone": "Drone Technology",
    "vertical-ai-agri": "Smart Agriculture",
  };

  return (
    <section className="bg-black border-b border-[#FECB00]/20">
      {/* Section Header */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#FECB00]/20 pb-8">
          <div>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-[2px] w-8 bg-[#FECB00]" />
              <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.28em] text-[#FECB00]">
                CORE TECHNOLOGY VERTICALS
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white">
              THREE PILLARS OF <span className="text-[#FECB00]">INNOVATION.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#B5B5B5]">
            Integrated capabilities spanning digital-to-physical manufacturing, aerial
            systems, and intelligent automation.
          </p>
        </div>
      </div>

      {/* Asymmetric Full-Width Verticals */}
      <div className="divide-y divide-[#FECB00]/20">
        {VERTICALS.map((vertical, index) => {
          const isReversed = index % 2 === 1;
          return (
            <div
              key={vertical.id}
              id={vertical.id}
              className={`py-20 lg:py-28 ${
                index % 2 === 1 ? "bg-[#0A0A0A]" : "bg-black"
              }`}
            >
              <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  {/* Visual Column */}
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6 }}
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative group">
                      <div className="relative aspect-[16/11] w-full bg-[#0A0A0A] border border-[#FECB00]/40 overflow-hidden clip-chamfer-lg">
                        <Image
                          src={vertical.image}
                          alt={vertical.imageAlt}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                        <div className="absolute top-4 left-4 bg-black/90 border border-[#FECB00] px-3 py-1 font-mono-tech text-xs font-bold text-[#FECB00]">
                          VERTICAL {vertical.number}
                        </div>
                      </div>

                      {/* Tech Spec Strip */}
                      <div className="grid grid-cols-3 border-x border-b border-[#FECB00]/30 bg-black">
                        {vertical.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="p-3 sm:p-4 border-r last:border-r-0 border-[#FECB00]/20"
                          >
                            <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#B5B5B5]">
                              {spec.label}
                            </p>
                            <p className="font-display text-sm sm:text-base font-bold uppercase text-[#FECB00] mt-0.5">
                              {spec.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  {/* Content Column */}
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className={`lg:col-span-6 space-y-6 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.25em] text-[#FECB00]">
                      {vertical.label}
                    </p>

                    <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase leading-[0.95] tracking-tight text-white">
                      {vertical.titleLines[0]}
                      <span className="block text-[#FECB00] mt-1">
                        {vertical.titleLines[1]}
                      </span>
                    </h3>

                    <p className="text-base sm:text-lg text-[#B5B5B5] leading-relaxed max-w-xl">
                      {vertical.description}
                    </p>

                    {/* Services Grid */}
                    <div className="pt-2">
                      <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/70 mb-3">
                        CAPABILITIES &amp; SERVICES
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {vertical.services.map((service) => (
                          <div
                            key={service}
                            className="flex items-center gap-2.5 border border-white/10 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white hover:border-[#FECB00]/50 transition-colors"
                          >
                            <CheckSquare className="h-4 w-4 shrink-0 text-[#FECB00]" />
                            <span>{service}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4">
                      <a
                        href={vertical.ctaHref}
                        onClick={() =>
                          onSelectInterest?.(interestMap[vertical.id] || "Other")
                        }
                        className="inline-flex items-center gap-3 bg-[#FECB00] px-7 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-black hover:bg-[#D9A900] transition-colors clip-chamfer-sm"
                      >
                        <span>{vertical.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
