"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between bg-black pt-24 pb-8 overflow-hidden border-b border-[#FECB00]/20"
    >
      {/* Background tech grid (pure solid lines) */}
      <div className="absolute inset-0 bg-tech-grid pointer-events-none" aria-hidden="true" />

      {/* Geometric Polygonal Gold Lines */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-30"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <motion.path
          d="M-60 180 L280 180 L420 40 L1080 40 L1220 180 L1500 180"
          stroke="#FECB00"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
        />
        <motion.path
          d="M-40 740 L340 740 L480 860 L1140 860 L1280 720 L1500 720"
          stroke="#D9A900"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.8 }}
          transition={{ duration: 2.1, ease: "easeInOut", delay: 0.2 }}
        />
        <polygon
          points="1160,120 1320,210 1320,390 1160,480 1000,390 1000,210"
          stroke="#FECB00"
          strokeWidth="0.75"
          strokeOpacity="0.35"
        />
      </svg>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 my-auto py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3 border border-[#FECB00]/40 bg-[#0A0A0A] px-4 py-2"
            >
              <span className="h-2 w-2 bg-[#FECB00]" />
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.26em] text-[#FECB00]">
                TECHNOLOGY • INNOVATION • FUTURE
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl md:text-7xl xl:text-[5.25rem] font-black uppercase leading-[0.95] tracking-tight text-white"
            >
              BUILD THE <span className="text-[#FECB00]">FUTURE.</span>
              <span className="block mt-2 text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem]">
                <span className="text-[#FECB00]">PRINT.</span> FLY.{" "}
                <span className="text-[#FECB00]">INTELLIGENCE.</span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="max-w-2xl text-base sm:text-lg text-[#B5B5B5] leading-relaxed"
            >
              From 3D creation and drone technology to artificial intelligence and smart
              agriculture, we turn innovative ideas into real-world solutions.
            </motion.p>

            {/* Primary & Secondary Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#vertical-3d"
                className="inline-flex items-center gap-3 bg-[#FECB00] px-7 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-black hover:bg-[#D9A900] transition-colors clip-chamfer-sm gold-glow-subtle"
              >
                <span>Explore Our Technologies</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#about"
                className="group inline-flex items-center gap-3 border border-[#FECB00] bg-black px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-white hover:bg-[#FECB00] hover:text-black transition-colors clip-chamfer-sm"
              >
                <Compass className="h-4 w-4 text-[#FECB00] group-hover:text-black" />
                <span>Discover GlobalVeda</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Futuristic Lab Visual & Floating Geometric Frame */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="relative"
            >
              {/* Floating geometric corner accents */}
              <div
                className="absolute -top-3 -left-3 h-10 w-10 border-t-2 border-l-2 border-[#FECB00] z-20"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-3 -right-3 h-10 w-10 border-b-2 border-r-2 border-[#FECB00] z-20"
                aria-hidden="true"
              />

              {/* Main Visual Container */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative aspect-[4/3] lg:aspect-[4/4.3] w-full bg-[#0A0A0A] border border-[#FECB00]/40 overflow-hidden clip-chamfer-lg gold-glow-subtle"
              >
                <Image
                  src="/images/hero-lab.png"
                  alt="GlobalVeda Labs 3D Printer, Autonomous Drone, and Smart Agriculture Telemetry"
                  fill
                  className="object-cover"
                  priority
                />

                {/* Minimal HUD Overlay */}
                <div className="absolute bottom-0 inset-x-0 bg-black/85 border-t border-[#FECB00]/40 px-5 py-3.5 flex items-center justify-between">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#FECB00]">
                      DIGITAL FABRICATION &amp; AI LAB
                    </p>
                    <p className="text-xs font-semibold text-white mt-0.5">
                      Transforming Ideas Into Reality
                    </p>
                  </div>
                  <div className="font-mono-tech text-[11px] text-[#FECB00] border border-[#FECB00]/40 px-2.5 py-1">
                    GVL // 01
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Bar */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-6 border-t border-[#FECB00]/20">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="font-mono-tech text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#FECB00] uppercase">
            3D DESIGN <span className="text-white/40 mx-2">|</span> DRONE TECHNOLOGY{" "}
            <span className="text-white/40 mx-2">|</span> AI &amp; SMART AGRICULTURE
          </p>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#B5B5B5]">
            SCROLL TO EXPLORE ↓
          </span>
        </div>
      </div>
    </section>
  );
}
