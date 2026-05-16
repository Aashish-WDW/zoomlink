"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, type Variants, type Transition } from "framer-motion";
import Particles from "@/components/magicui/particles";
import NumberTicker from "@/components/magicui/number-ticker";
import { ShimmerButton } from "@/components/magicui/shimmer-button";

const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1580834341580-8c17a3a630ca?auto=format&fit=crop&w=1600&q=75",
    alt: "Riyadh Saudi Arabia modern cityscape",
  },
  {
    src: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1600&q=75",
    alt: "Distribution and logistics warehouse",
  },
  {
    src: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1600&q=75",
    alt: "Delivery fleet trucks",
  },
  {
    src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=75",
    alt: "Saudi Arabia infrastructure development",
  },
];

const stats = [
  { numValue: 500, suffix: "+", label: "HORECA Accounts" },
  { numValue: 14, prefix: "SAR ", suffix: "M", label: "Platform Scale" },
  { numValue: 12, suffix: " Years", label: "Operational Legacy" },
  { numValue: 3, suffix: " Cities", label: "Western Region" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
};

const itemTransition: Transition = { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] };

const itemVariants: Variants = {
  hidden: { y: 30, opacity: 0, filter: "blur(8px)" },
  visible: { y: 0, opacity: 1, filter: "blur(0px)", transition: itemTransition },
};

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((c) => (c + 1) % heroImages.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen bg-brand-blue flex flex-col justify-center overflow-hidden">
      {/* Auto-changing background images */}
      {heroImages.map((img, i) => (
        <div
          key={img.src}
          className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
          style={{ opacity: i === current ? 1 : 0, zIndex: i === current ? 1 : 0 }}
        >
          <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="100vw" priority={i === 0} />
          <div className="absolute inset-0 bg-black/50" />
        </div>
      ))}

      {/* Magic UI Particles */}
      <Particles className="z-[2]" quantity={70} color="#0DA71E" size={0.5} staticity={40} />
      <Particles className="z-[2]" quantity={40} color="#ffffff" size={0.3} staticity={60} />

      {/* Grid overlay */}
      <div className="absolute inset-0 pointer-events-none z-[3]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="hero-grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>
      </div>

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none z-[3]"
        style={{ background: "radial-gradient(ellipse at 20% 60%, rgba(13,167,30,0.10) 0%, transparent 55%), radial-gradient(ellipse at 80% 30%, rgba(255,255,255,0.04) 0%, transparent 50%)" }}
      />

      {/* Main content */}
      <motion.div
        className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 pb-44"
        style={{ zIndex: 10 }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Eyebrow */}
        <motion.div variants={itemVariants} className="flex items-center gap-3 mb-10">
          <div className="w-10 h-px bg-brand-green" />
          <span className="text-brand-green text-xs font-semibold tracking-[0.28em] uppercase">
            Zoomlink Trading Limited
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl lg:text-[5.5rem] font-light text-white leading-[1.08] mb-7"
        >
          Building <br />
          <span className="font-semibold italic">Tomorrow&apos;s</span> <br />
          Saudi Arabia
        </motion.h1>

        {/* Subheading */}
        <motion.p variants={itemVariants} className="text-lg sm:text-xl text-white/65 max-w-lg leading-relaxed mb-11">
          A proven 12-year B2B distribution engine scaling to a SAR 14M industrial platform across the Western Region.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-10">
          <ShimmerButton
            shimmerColor="rgba(255,255,255,0.35)"
            background="var(--color-brand-green)"
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
          >
            Explore Opportunities
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </ShimmerButton>
          <Link
            href="/projects"
            className="inline-flex items-center border border-white/30 text-white px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-white/10 transition-colors duration-200"
          >
            View Projects
          </Link>
        </motion.div>

        {/* Slide indicators */}
        <motion.div variants={itemVariants} className="flex gap-2">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`transition-all duration-300 rounded-full ${i === current ? "w-6 h-1.5 bg-brand-green" : "w-1.5 h-1.5 bg-white/30 hover:bg-white/50"}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Stats strip */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-white/10" style={{ zIndex: 10 }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex-1 min-w-[120px] py-5 px-4 ${i < 3 ? "border-r border-white/10" : ""}`}
              >
                <div className="text-2xl font-bold text-white leading-tight">
                  {stat.prefix ?? ""}
                  <NumberTicker value={stat.numValue} className="text-white" />
                  {stat.suffix}
                </div>
                <div className="text-white/40 text-xs uppercase tracking-widest mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
