import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Zoomlink Trading Limited — B2B Distribution & Industrial Platform",
  description:
    "A proven 12-year B2B distribution engine scaling to a SAR 14M industrial platform across the Western Region of Saudi Arabia.",
};
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import BlurFade from "@/components/magicui/blur-fade";
import NumberTicker from "@/components/magicui/number-ticker";
import { Ripple } from "@/components/magicui/ripple";
import { BorderBeam } from "@/components/magicui/border-beam";

const services = [
  {
    label: "Distribution",
    title: "B2B Wholesale & Logistics",
    description:
      "500+ active HORECA accounts, owned cold-chain fleet, and exclusive Al Watania distribution rights across the Western Region.",
    href: "/projects",
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=75",
    imageAlt: "Warehouse and logistics operations",
    cta: "View Projects",
  },
  {
    label: "Manufacturing",
    title: "Zoom Water & Vertical Integration",
    description:
      "SAR 4.5M water manufacturing project delivering 16,000 BPH capacity and targeting SAR 7.5M annual net profit.",
    href: "/upcoming",
    imageUrl: "https://images.unsplash.com/photo-1559839914-17aae19cec71?auto=format&fit=crop&w=800&q=75",
    imageAlt: "Water bottle manufacturing plant",
    cta: "Upcoming Projects",
  },
  {
    label: "Technology",
    title: "Janoub Enterprises Portfolio",
    description:
      "Automation gates, audio systems, solar panels, and electrical panels — expanded through strategic merger.",
    href: "/partners",
    imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=75",
    imageAlt: "Solar panel technology installation",
    cta: "Meet Our Partners",
  },
];

const highlights = [
  {
    imageUrl: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=600&q=75",
    imageAlt: "Fleet of delivery trucks",
    tag: "Logistics",
    title: "SAR 10M Fleet Expansion",
    desc: "+40% capacity, 12 new routes across Jeddah and Al Baha.",
    href: "/projects",
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=600&q=75",
    imageAlt: "Petrol station infrastructure",
    tag: "Upcoming",
    title: "Zoom Petrol Stations",
    desc: "High-traffic micro-hubs doubling as last-mile logistics nodes.",
    href: "/upcoming",
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=75",
    imageAlt: "Construction and infrastructure project",
    tag: "Partnership",
    title: "JV with Al Maftol",
    desc: "2,850+ projects — MEP/HVAC across Saudi Arabia and Qatar.",
    href: "/partners",
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?auto=format&fit=crop&w=600&q=75",
    imageAlt: "Food and FMCG distribution",
    tag: "Distribution",
    title: "Al Watania Exclusive Rights",
    desc: "Regional exclusivity with the Middle East's largest poultry producer.",
    href: "/projects",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <Hero />

        {/* About strip */}
        <section id="about" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
              {/* Text */}
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-8 h-px bg-brand-green" />
                  <span className="text-brand-green text-xs font-semibold tracking-[0.2em] uppercase">
                    Zoomlink Trading Limited
                  </span>
                </div>
                <h2 className="font-display text-4xl sm:text-5xl font-light text-brand-blue leading-tight mb-6">
                  12 Years of <br />
                  <em className="italic font-medium">Distribution Excellence</em>
                </h2>
                <p className="text-gray-500 text-base leading-relaxed mb-6">
                  Built on a foundation of 500+ active HORECA accounts and deep logistics expertise in the Western Region, Zoomlink is scaling to a SAR 14M industrial platform combining high-velocity wholesale and integrated manufacturing.
                </p>
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[
                    { num: 500, suffix: "+", label: "HORECA Accounts" },
                    { num: 14, prefix: "SAR ", suffix: "M", label: "Platform Scale" },
                    { num: 12, suffix: " Yrs", label: "Legacy" },
                  ].map((s) => (
                    <div key={s.label} className="text-center bg-[#f5f6fa] rounded-xl py-4 px-2">
                      <div className="font-display text-2xl font-semibold text-brand-blue">
                        {s.prefix ?? ""}<NumberTicker value={s.num} className="text-brand-blue" />{s.suffix}
                      </div>
                      <div className="text-gray-400 text-xs mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-brand-blue text-sm font-semibold border-b border-brand-blue/30 pb-0.5 hover:border-brand-blue transition-colors"
                >
                  Learn About Saudi Vision 2030
                  <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>

              {/* Image collage */}
              <div className="grid grid-cols-2 gap-3 h-[420px]">
                <div className="relative rounded-2xl overflow-hidden row-span-2">
                  <Image
                    src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=600&q=75"
                    alt="Distribution center operations"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="relative rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=600&q=75"
                    alt="Truck fleet"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="relative rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=75"
                    alt="HORECA restaurant partner"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services section */}
        <section className="py-20 bg-[#f5f6fa]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-6 h-px bg-brand-green" />
                <span className="text-brand-green text-xs font-semibold tracking-[0.2em] uppercase">
                  What We Do
                </span>
                <div className="w-6 h-px bg-brand-green" />
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-light text-brand-blue">
                Our <em className="italic font-medium">Core Services</em>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {services.map((service, i) => (
                <BlurFade key={i} delay={i * 0.1} inViewMargin="-40px">
                <Link
                  href={service.href}
                  className="relative group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-[0_8px_40px_rgba(3,23,90,0.10)] hover:border-brand-blue/10 transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={service.imageUrl}
                      alt={service.imageAlt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute top-4 left-4 text-xs font-semibold text-brand-green tracking-widest uppercase bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full">
                      {service.label}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display text-xl font-semibold text-brand-blue mb-2 leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">
                      {service.description}
                    </p>
                    <div className="flex items-center gap-2 text-brand-green text-sm font-semibold group-hover:gap-3 transition-all">
                      {service.cta}
                      <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                  <BorderBeam size={160} duration={10} colorFrom="#0DA71E" colorTo="#03175a" borderWidth={1.5} delay={i * 2} />
                </Link>
                </BlurFade>
              ))}
            </div>
          </div>
        </section>

        {/* Saudi Arabia opportunity teaser */}
        <section className="relative py-24 bg-brand-blue overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1580834341580-8c17a3a630ca?auto=format&fit=crop&w=1600&q=60"
              alt="Riyadh Saudi Arabia cityscape"
              fill
              className="object-cover opacity-15"
              sizes="100vw"
            />
          </div>
          <Ripple mainCircleSize={120} numCircles={7} mainCircleOpacity={0.12} />
          <div className="absolute inset-0 pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="cta-grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#cta-grid)" />
            </svg>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-6 h-px bg-brand-green" />
              <span className="text-brand-green text-xs font-semibold tracking-[0.2em] uppercase">
                The Opportunity
              </span>
              <div className="w-6 h-px bg-brand-green" />
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight mb-6 max-w-3xl mx-auto">
              Saudi Vision 2030 — <br />
              <em className="italic font-medium text-brand-green">Enter at the Right Time</em>
            </h2>
            <p className="text-white/55 max-w-2xl mx-auto text-base leading-relaxed mb-10">
              Saudi Arabia is the largest country in the Middle East, strategically connecting Asia, Africa, and Europe. With hundreds of billions invested in Vision 2030, the Kingdom represents a once-in-a-generation expansion opportunity.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-brand-green text-white px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-brand-green-dark transition-colors duration-200"
            >
              Read the Full Analysis
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </section>

        {/* Highlights grid */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10 gap-4">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-px bg-brand-green" />
                  <span className="text-brand-green text-xs font-semibold tracking-[0.2em] uppercase">
                    Highlights
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-light text-brand-blue">
                  Featured <em className="italic font-medium">Initiatives</em>
                </h2>
              </div>
              <Link
                href="/projects"
                className="hidden sm:inline-flex items-center gap-2 text-brand-blue text-sm font-semibold border-b border-brand-blue/30 pb-0.5 hover:border-brand-blue transition-colors flex-shrink-0"
              >
                All Projects
                <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {highlights.map((item, i) => (
                <Link
                  key={i}
                  href={item.href}
                  className="group relative rounded-2xl overflow-hidden h-64 block"
                >
                  <Image
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                  <div className="absolute inset-0 p-5 flex flex-col justify-end">
                    <span className="text-brand-green text-xs font-semibold tracking-widest uppercase mb-1">
                      {item.tag}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-white leading-tight mb-1">
                      {item.title}
                    </h3>
                    <p className="text-white/60 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
