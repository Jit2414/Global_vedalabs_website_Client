"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Award, BookOpen, Calendar, Check, GraduationCap, X } from "lucide-react";
import { TRAINING_PROGRAMS, TrainingProgram } from "@/data/siteData";

interface EducationSectionProps {
  onSelectTraining?: (interest: string) => void;
}

export default function EducationSection({ onSelectTraining }: EducationSectionProps) {
  const [selectedProgram, setSelectedProgram] = useState<TrainingProgram | null>(null);

  useEffect(() => {
    if (!selectedProgram) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProgram(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProgram]);

  const mapProgramToInterest = (id: string) => {
    if (id === "drone-training") return "Drone Training";
    if (id === "ai-training") return "AI Training";
    return "3D Design & Printing";
  };

  return (
    <section
      id="education"
      className="bg-[#0A0A0A] py-24 lg:py-32 border-b border-[#FECB00]/20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#FECB00]" />
              <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.28em] text-[#FECB00]">
                EDUCATION &amp; TRAINING
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black uppercase leading-[0.98] tracking-tight text-white">
              LEARN TODAY. <span className="text-[#FECB00]">BUILD TOMORROW.</span>
            </h2>
          </div>

          <p className="max-w-xl text-base text-[#B5B5B5] leading-relaxed">
            Learn emerging technologies through practical training, real projects,
            demonstrations, workshops, and hands-on experience.
          </p>
        </div>

        {/* 3 Training Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TRAINING_PROGRAMS.map((program, idx) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="flex flex-col bg-black border border-[#FECB00]/30 hover:border-[#FECB00] transition-colors p-7 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.22em] text-[#FECB00]">
                  {program.code}
                </span>
                <GraduationCap className="h-5 w-5 text-[#FECB00]" />
              </div>

              <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight text-white">
                {program.title}
              </h3>
              <p className="mt-2 text-sm text-[#B5B5B5]">{program.subtitle}</p>

              {/* Curriculum Modules */}
              <ul className="mt-6 space-y-2.5 flex-1">
                {program.topics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-center gap-3 text-sm text-white border-l-2 border-[#FECB00]/40 pl-3 py-1"
                  >
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>

              {/* Future-ready Metadata Placeholders */}
              <div className="mt-6 pt-5 border-t border-white/10 space-y-2 text-xs font-mono-tech text-[#B5B5B5]">
                <div className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5 text-[#FECB00]" />
                  <span>{program.durationPlaceholder}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-3.5 w-3.5 text-[#FECB00]" />
                  <span>{program.certificate}</span>
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setSelectedProgram(program)}
                  className="inline-flex w-full items-center justify-center gap-2 border border-[#FECB00] bg-black px-5 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FECB00] hover:bg-[#FECB00] hover:text-black transition-colors cursor-pointer"
                >
                  <span>Explore Training</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex justify-center">
          <a
            href="#contact"
            onClick={() => onSelectTraining?.("AI Training")}
            className="inline-flex items-center gap-3 bg-[#FECB00] px-8 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-black hover:bg-[#D9A900] transition-colors clip-chamfer-sm"
          >
            <BookOpen className="h-4 w-4" />
            <span>Join Our Training Programs</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Training Program Syllabus / Batch Modal */}
      {selectedProgram && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-training-title"
          onClick={() => setSelectedProgram(null)}
        >
          <div
            className="relative w-full max-w-xl bg-[#0A0A0A] border border-[#FECB00] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProgram(null)}
              aria-label="Close training details"
              className="absolute top-4 right-4 border border-white/20 p-2 text-white hover:border-[#FECB00] hover:text-[#FECB00] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#FECB00]">
              {selectedProgram.code} // TRAINING TRACK
            </span>
            <h3
              id="modal-training-title"
              className="font-display text-3xl font-black uppercase text-white mt-2"
            >
              {selectedProgram.title}
            </h3>
            <p className="text-sm text-[#B5B5B5] mt-2">{selectedProgram.subtitle}</p>

            <div className="mt-6 space-y-2">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/70">
                CORE MODULES
              </p>
              {selectedProgram.topics.map((topic) => (
                <div key={topic} className="flex items-center gap-2.5 text-sm text-white">
                  <Check className="h-4 w-4 text-[#FECB00]" />
                  <span>{topic}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 border border-[#FECB00]/25 bg-black p-4 text-xs font-mono-tech text-[#B5B5B5]">
              <div>{selectedProgram.durationPlaceholder}</div>
              <div>{selectedProgram.batchPlaceholder}</div>
              <div>{selectedProgram.feePlaceholder}</div>
              <div className="text-[#FECB00]">{selectedProgram.certificate}</div>
            </div>

            <div className="mt-6 flex justify-end">
              <a
                href="#contact"
                onClick={() => {
                  onSelectTraining?.(mapProgramToInterest(selectedProgram.id));
                  setSelectedProgram(null);
                }}
                className="inline-flex items-center gap-2 bg-[#FECB00] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.16em] text-black hover:bg-[#D9A900] transition-colors"
              >
                <span>Register Interest</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
