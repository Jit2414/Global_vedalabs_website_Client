"use client";

import React from "react";
import { motion } from "framer-motion";
import { Compass, Cpu, Hammer, Layers, Sparkles, Lightbulb, PenTool, Wrench, FlaskConical, Rocket } from "lucide-react";
import { WHY_PILLARS, INNOVATION_PROCESS } from "@/data/siteData";

const WHY_ICONS = [Sparkles, Hammer, Cpu, Compass, Layers];
const PROCESS_ICONS = [Lightbulb, PenTool, Wrench, FlaskConical, Rocket];

export default function WhyAndProcessSection() {
  return (
    <>
      {/* SECTION 10: WHY GLOBALVEDA LABS */}
      <section className="bg-[#0A0A0A] py-24 lg:py-32 border-b border-[#FECB00]/20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14 space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#FECB00]" />
              <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.28em] text-[#FECB00]">
                WHY GLOBALVEDA LABS
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase leading-[0.98] tracking-tight text-white">
              MORE THAN TECHNOLOGY.{" "}
              <span className="text-[#FECB00]">WE BUILD POSSIBILITIES.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {WHY_PILLARS.map((pillar, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <motion.div
                  key={pillar.code}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="bg-black border border-[#FECB00]/25 p-6 flex flex-col justify-between hover:border-[#FECB00] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="h-10 w-10 border border-[#FECB00]/40 bg-[#0A0A0A] flex items-center justify-center">
                        <Icon className="h-5 w-5 text-[#FECB00]" />
                      </div>
                      <span className="font-mono-tech text-xs text-[#FECB00]/70">
                        {pillar.code}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#B5B5B5] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-6 h-[2px] w-10 bg-[#FECB00]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 11: OUR INNOVATION PROCESS */}
      <section className="bg-black py-24 lg:py-32 border-b border-[#FECB00]/20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#FECB00]" />
                <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.28em] text-[#FECB00]">
                  OUR INNOVATION PROCESS
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-black uppercase tracking-tight text-white">
                FROM CONCEPT TO <span className="text-[#FECB00]">REALITY.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-[#B5B5B5]">
              A disciplined five-stage engineering workflow turning raw ideas into
              tested, usable solutions.
            </p>
          </div>

          {/* Connected Horizontal Process Visualization */}
          <div className="relative">
            {/* Connecting gold line on desktop */}
            <div
              className="hidden lg:block absolute top-11 left-8 right-8 h-[1px] bg-[#FECB00]/40 z-0"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
              {INNOVATION_PROCESS.map((item, idx) => {
                const Icon = PROCESS_ICONS[idx % PROCESS_ICONS.length];
                return (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="bg-[#0A0A0A] border border-[#FECB00]/30 p-6 hover:border-[#FECB00] transition-colors"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <div className="h-11 w-11 bg-black border border-[#FECB00] flex items-center justify-center">
                        <Icon className="h-5 w-5 text-[#FECB00]" />
                      </div>
                      <span className="font-mono-tech text-xs font-bold tracking-[0.2em] text-[#FECB00]">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-black uppercase tracking-wide text-white">
                      {item.step} — <span className="text-[#FECB00]">{item.title}</span>
                    </h3>
                    <p className="mt-2.5 text-sm text-[#B5B5B5] leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
