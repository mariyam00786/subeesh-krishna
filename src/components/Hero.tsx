"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function Hero() {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] min-h-[100dvh] md:min-h-screen flex flex-col justify-end md:justify-center bg-black overflow-hidden scroll-mt-[70px]"
    >
      {/* ============================================================== */}
      {/* 1. DESKTOP HERO BACKGROUND (md and above)                      */}
      {/* Subeesh & Cinema Camera rendered in crystal-clear chiaroscuro  */}
      {/* ============================================================== */}
      <div
        className="hidden md:block absolute inset-0 z-0 pointer-events-none"
        aria-hidden="true"
      >
        <Image
          src="/images/hero-bw.jpg"
          alt={`${personal.name} - Cinematographer, Video Editor, Director`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[80%_center] lg:object-center"
        />
        {/* Soft horizontal scrim on left half to guarantee pristine text contrast without touching Subeesh */}
        <div className="absolute inset-y-0 left-0 w-full md:w-[65%] lg:w-[58%] bg-gradient-to-r from-black via-black/85 to-transparent pointer-events-none" />
        {/* Subtle top and bottom atmospheric vignettes */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/80 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-black/50 to-transparent pointer-events-none" />
      </div>

      {/* ============================================================== */}
      {/* 2. MOBILE HERO BACKGROUND (< md)                               */}
      {/* Positioned in upper viewport with seamless gradient blend       */}
      {/* ============================================================== */}
      <div
        className="md:hidden absolute inset-x-0 top-0 h-[52svh] sm:h-[58svh] z-0 pointer-events-none"
        aria-hidden="true"
      >
        <Image
          src="/images/hero-mobile.jpg"
          alt={`${personal.name} - Cinematographer, Video Editor, Director`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
        {/* Top subtle vignette behind fixed navbar */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/80 via-black/40 to-transparent pointer-events-none" />
        {/* Seamless bottom fade blending into solid black bio container */}
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none" />
      </div>

      {/* ============================================================== */}
      {/* 3. HERO EDITORIAL TYPOGRAPHY                                    */}
      {/* Left-anchored on desktop, balanced on mobile                    */}
      {/* ============================================================== */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 pt-20 pb-7 sm:pb-10 md:py-20 flex flex-col items-center md:items-start text-center md:text-left">
        <div className="max-w-[620px] lg:max-w-[660px] flex flex-col items-center md:items-start">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.1] text-amber-300 text-[0.68rem] md:text-[0.72rem] font-medium tracking-[0.16em] uppercase mb-3 md:mb-4 shadow-sm backdrop-blur-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span>Cinematographer • Editor • Director</span>
          </motion.div>

          {/* Main Name Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="text-[clamp(2.1rem,6.5vw,4.5rem)] font-extrabold tracking-[0.03em] leading-[0.95] text-white/95 uppercase mb-2.5 md:mb-3 selection:bg-white selection:text-black"
          >
            {personal.name}
          </motion.h1>

          {/* Role Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="text-[0.72rem] sm:text-[0.75rem] md:text-[0.88rem] font-medium tracking-[0.15em] md:tracking-[0.16em] uppercase text-white/60 mb-3.5 md:mb-6"
          >
            {personal.role}
          </motion.p>

          {/* Hero Bio Paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24 }}
            className="space-y-1.5 md:space-y-2 text-white/65"
          >
            {personal.heroIntro.map((line, idx) => (
              <p
                key={idx}
                className={`text-[0.82rem] sm:text-[0.85rem] md:text-[0.95rem] font-normal leading-[1.6] md:leading-[1.65] [text-wrap:balance] ${
                  idx >= 2 ? "hidden sm:block" : ""
                }`}
              >
                {line}
              </p>
            ))}
          </motion.div>

          {/* Quick Action Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-5 md:mt-8"
          >
            <a
              href="#projects"
              className="btn-pill group flex items-center gap-2 !py-2 !px-4 text-[0.74rem]"
            >
              <span>EXPLORE WORKS</span>
              <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#short-film"
              className="px-4 py-2 rounded-full border border-white/15 bg-white/[0.03] text-white/80 hover:text-white hover:border-amber-400/50 hover:bg-white/[0.06] text-[0.74rem] font-medium tracking-[0.1em] uppercase transition-all duration-300"
            >
              Featured Film
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
