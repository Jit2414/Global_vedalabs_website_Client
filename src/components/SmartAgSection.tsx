"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Cpu, Droplets, Radar, ScanLine, Sprout, Activity, Bot } from "lucide-react";
import { SMART_AG_USE_CASES } from "@/data/siteData";

interface SmartAgSectionProps {
  onSelectInterest?: (interest: string) => void;
}

const USE_CASE_ICONS = [
  Activity,
  ScanLine,
  Radar,
  Droplets,
  Sprout,
  Cpu,
  Bot,
];

export default function SmartAgSection({ onSelectInterest }: SmartAgSectionProps) {
  return (
    <section
      id="smart-agriculture"
      className="relative bg-black py-24 lg:py-32 border-b border-[#FECB00]/20 overflow-hidden"
    >
      {/* Subtle dense telemetry grid */}
      <div
        className="absolute inset-0 bg-tech-grid-dense opacity-60 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Top Feature Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-3 border border-[#FECB00]/40 bg-[#0A0A0A] px-4 py-1.5">
              <span className="h-2 w-2 bg-[#FECB00]" />
              <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.26em] text-[#FECB00]">
                SMART AGRICULTURE FEATURE
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase leading-[0.96] tracking-tight text-white">
              THE FUTURE OF FARMING IS{" "}
              <span className="text-[#FECB00]">INTELLIGENT.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#B5B5B5] leading-relaxed">
              Combining artificial intelligence, drones, IoT, automation, and data-driven
              insights to make agriculture smarter, more efficient, and more sustainable.
            </p>

            <div className="pt-2">
              <a
                href="#contact"
                onClick={() => onSelectInterest?.("Smart Agriculture")}
                className="inline-flex items-center gap-3 bg-[#FECB00] px-8 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-black hover:bg-[#D9A900] transition-colors clip-chamfer-sm"
              >
                <span>Discover Smart Agriculture</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[16/10] w-full bg-[#0A0A0A] border border-[#FECB00]/50 overflow-hidden clip-chamfer-lg gold-glow-subtle"
            >
              <Image
                src="/images/smart-ag-feature.png"
                alt="Agricultural drone flying over farmland with digital crop telemetry overlays"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-black/85 border-t border-[#FECB00]/40 px-5 py-3 flex items-center justify-between font-mono-tech text-[11px]">
                <span className="text-[#FECB00] uppercase tracking-[0.2em]">
                  AERIAL &amp; IOT TELEMETRY ACTIVE
                </span>
                <span className="text-white/70">PRECISION AGRI // GVL</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 7 Use Cases */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SMART_AG_USE_CASES.map((item, idx) => {
            const Icon = USE_CASE_ICONS[idx % USE_CASE_ICONS.length];
            return (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="bg-[#0A0A0A] border border-[#FECB00]/25 p-6 hover:border-[#FECB00] transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <Icon className="h-5 w-5 text-[#FECB00]" />
                  <span className="font-mono-tech text-[11px] text-[#FECB00]/75">
                    {item.code}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#B5B5B5] leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
