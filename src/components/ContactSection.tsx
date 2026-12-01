"use client";

import React, { useState, useEffect } from "react";
import { Mail, MapPin, Phone, Send, CheckCircle2, Loader2, Share2 } from "lucide-react";
import { CONTACT_INTEREST_OPTIONS } from "@/data/siteData";

interface ContactSectionProps {
  preselectedInterest?: string;
}

export default function ContactSection({ preselectedInterest }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState<string>(
    preselectedInterest || CONTACT_INTEREST_OPTIONS[0]
  );
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedInterest) {
      setSubmitted(false);
      const matched = CONTACT_INTEREST_OPTIONS.find(
        (opt) => opt.toLowerCase() === preselectedInterest.toLowerCase()
      );
      if (matched) {
        setInterest(matched);
      } else {
        setInterest("Product Purchase");
        setMessage((prev) =>
          prev
            ? prev
            : `I would like more information regarding: ${preselectedInterest}.`
        );
      }
    }
  }, [preselectedInterest]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!phone.trim() || phone.trim().length < 7) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = "Please describe your project or inquiry (min 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="bg-[#0A0A0A] py-24 lg:py-32 border-b border-[#FECB00]/20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Info Placeholders */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#FECB00]" />
                <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.28em] text-[#FECB00]">
                  CONTACT US
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-black uppercase leading-[0.98] tracking-tight text-white">
                CONNECT WITH <span className="text-[#FECB00]">GLOBALVEDA LABS.</span>
              </h2>
              <p className="text-base text-[#B5B5B5] leading-relaxed">
                Reach out for custom 3D manufacturing, drone technology, AI &amp; smart
                agriculture solutions, training programs, or partnership inquiries.
              </p>
            </div>

            <div className="space-y-4">
              <div className="border border-[#FECB00]/30 bg-black p-5 flex items-start gap-4">
                <Mail className="h-5 w-5 text-[#FECB00] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FECB00]">
                    EMAIL ADDRESS
                  </p>
                  <p className="text-sm text-white mt-1">
                    contact@globalvedalabs.com (Placeholder)
                  </p>
                </div>
              </div>

              <div className="border border-[#FECB00]/30 bg-black p-5 flex items-start gap-4">
                <Phone className="h-5 w-5 text-[#FECB00] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FECB00]">
                    PHONE NUMBER
                  </p>
                  <p className="text-sm text-white mt-1">
                    +91 00000 00000 (Placeholder)
                  </p>
                </div>
              </div>

              <div className="border border-[#FECB00]/30 bg-black p-5 flex items-start gap-4">
                <MapPin className="h-5 w-5 text-[#FECB00] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FECB00]">
                    LAB LOCATION
                  </p>
                  <p className="text-sm text-white mt-1">
                    GlobalVeda Labs Innovation Studio — City / Region Placeholder
                  </p>
                </div>
              </div>

              <div className="border border-[#FECB00]/30 bg-black p-5 flex items-start gap-4">
                <Share2 className="h-5 w-5 text-[#FECB00] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FECB00]">
                    SOCIAL CHANNELS
                  </p>
                  <p className="text-sm text-[#B5B5B5] mt-1">
                    LinkedIn • Instagram • YouTube • X (Links Ready)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Validated Gold-Bordered Form */}
          <div className="lg:col-span-7">
            <div className="bg-black border border-[#FECB00]/50 p-6 sm:p-10">
              {submitted ? (
                <div className="py-12 text-center space-y-5">
                  <CheckCircle2 className="h-14 w-14 text-[#FECB00] mx-auto" />
                  <h3 className="font-display text-3xl font-black uppercase text-white">
                    INQUIRY RECEIVED
                  </h3>
                  <p className="max-w-md mx-auto text-sm sm:text-base text-[#B5B5B5]">
                    Thank you, <span className="text-white font-semibold">{name}</span>.
                    Your inquiry regarding{" "}
                    <span className="text-[#FECB00] font-semibold">{interest}</span> has
                    been recorded. Connect your backend endpoint to process live
                    submissions.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setPhone("");
                      setMessage("");
                      setErrors({});
                    }}
                    className="inline-flex items-center gap-2 border border-[#FECB00] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#FECB00] hover:bg-[#FECB00] hover:text-black transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono-tech text-xs uppercase tracking-[0.18em] text-[#FECB00] mb-2"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full bg-[#0A0A0A] border border-[#FECB00]/40 px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FECB00] focus:outline-none"
                        required
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#FECB00]">{errors.name}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono-tech text-xs uppercase tracking-[0.18em] text-[#FECB00] mb-2"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full bg-[#0A0A0A] border border-[#FECB00]/40 px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FECB00] focus:outline-none"
                        required
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#FECB00]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block font-mono-tech text-xs uppercase tracking-[0.18em] text-[#FECB00] mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 00000 00000"
                        className="w-full bg-[#0A0A0A] border border-[#FECB00]/40 px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FECB00] focus:outline-none"
                        required
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#FECB00]">{errors.phone}</p>
                      )}
                    </div>

                    {/* Interested In */}
                    <div>
                      <label
                        htmlFor="contact-interest"
                        className="block font-mono-tech text-xs uppercase tracking-[0.18em] text-[#FECB00] mb-2"
                      >
                        Interested In *
                      </label>
                      <select
                        id="contact-interest"
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="w-full bg-[#0A0A0A] border border-[#FECB00]/40 px-4 py-3.5 text-sm text-white focus:border-[#FECB00] focus:outline-none"
                      >
                        {CONTACT_INTEREST_OPTIONS.map((option) => (
                          <option key={option} value={option} className="bg-black text-white">
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono-tech text-xs uppercase tracking-[0.18em] text-[#FECB00] mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your project, product inquiry, training interest, or partnership idea..."
                      className="w-full bg-[#0A0A0A] border border-[#FECB00]/40 px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FECB00] focus:outline-none resize-y"
                      required
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#FECB00]">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-[#FECB00] px-8 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-black hover:bg-[#D9A900] disabled:opacity-70 transition-colors clip-chamfer-sm cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Inquiry</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
