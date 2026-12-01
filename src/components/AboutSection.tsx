"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Cpu, Layers, Lightbulb, Wrench } from "lucide-react";

const ABOUT_PILLARS = [
  {
    icon: Lightbulb,
    title: "Innovation",
    detail: "Turning bold concepts into functional systems.",
  },
  {
    icon: Wrench,
    title: "Practical Learning",
    detail: "Hands-on engineering, fabrication, and experimentation.",
  },
  {
    icon: Layers,
    title: "Technology Access",
    detail: "Bringing advanced tools to students, creators, and communities.",
  },
  {
    icon: Cpu,
    title: "Real-World Solutions",
    detail: "Applied 3D manufacturing, drones, AI, and smart farming.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-[#0A0A0A] py-24 lg:py-32 border-b border-[#FECB00]/20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#FECB00]" />
              <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.28em] text-[#FECB00]">
                WHO WE ARE
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase leading-[1.02] tracking-tight text-white">
              Innovation Should Be{" "}
              <span className="text-[#FECB00]">Accessible to Everyone.</span>
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#B5B5B5] leading-relaxed">
              <p>
                GlobalVeda Labs is a technology-driven initiative focused on bringing advanced
                technologies closer to people through innovation, practical learning, digital
                fabrication, and real-world applications.
              </p>
              <p>
                From designing and manufacturing 3D-printed products to exploring drones,
                artificial intelligence, and smart agriculture, we aim to bridge the gap
                between ideas and technology.
              </p>
            </div>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {ABOUT_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="border border-[#FECB00]/25 bg-black p-5 hover:border-[#FECB00] transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <Icon className="h-5 w-5 text-[#FECB00]" />
                      <h3 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#B5B5B5] leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-4">
              <a
                href="#vertical-3d"
                className="inline-flex items-center gap-3 border border-[#FECB00] bg-black px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#FECB00] hover:bg-[#FECB00] hover:text-black transition-colors clip-chamfer-sm"
              >
                <span>Explore Our Vision</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Right: Laboratory Visual */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/3] w-full bg-black border border-[#FECB00]/40 overflow-hidden clip-chamfer-lg">
              <Image
                src="/images/about-lab.png"
                alt="GlobalVeda Labs Digital Fabrication and 3D Printing Laboratory"
                fill
                className="object-cover"
              />
              <div className="absolute top-4 right-4 bg-black/90 border border-[#FECB00]/50 px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FECB00]">
                FABRICATION STUDIO
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
